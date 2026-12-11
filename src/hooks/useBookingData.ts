import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "../lib/api.ts";
import { queryClient } from "../lib/queryClient.ts";
import { zodEnv } from "../lib/zodEnv.ts";
import type {
  PublicShop,
  Service,
  BookingCreateRequest,
  BookingCreateResponse,
} from "../types/booking.ts";

// ---------------------------------------------------------------------------
// Query Key Factory
// ---------------------------------------------------------------------------

export interface ServicesQueryOptions {
  shopId?: string;
  includeDown?: boolean;
}

export const bookingKeys = {
  shop: ["shop"] as const,
  allServices: ["services"] as const,
  services: (options?: ServicesQueryOptions) =>
    [
      "services",
      {
        shopId: options?.shopId ?? null,
        includeDown: Boolean(options?.includeDown),
      },
    ] as const,
  takenSlots: (shopId: string, date: string) =>
    ["taken-slots", shopId, date] as const,
  customerBookings: (shopId?: string, dateFilter?: string) =>
    [
      "customer-bookings",
      { shopId: shopId ?? "", dateFilter: dateFilter ?? "" },
    ] as const,
};

// ---------------------------------------------------------------------------
// Fetchers
// ---------------------------------------------------------------------------

export async function fetchShop(): Promise<PublicShop> {
  const res = await apiFetch(`${zodEnv.BACKEND_URL}/admin/shop`);
  if (!res.ok) {
    throw new Error("Failed to load shop details");
  }
  const json = await res.json();
  return (json.shop ?? json.data ?? json) as PublicShop;
}

export async function fetchServices(
  options?: ServicesQueryOptions,
): Promise<Service[]> {
  const params = new URLSearchParams();
  if (options?.shopId) params.set("shopId", options.shopId);
  if (options?.includeDown) params.set("includeDown", "true");

  const qs = params.toString() ? `?${params.toString()}` : "";
  const res = await apiFetch(`${zodEnv.BACKEND_URL}/admin/services${qs}`);
  if (!res.ok) {
    throw new Error("Failed to load services");
  }
  const json = await res.json();
  const list = json.services ?? json.data ?? json;
  return Array.isArray(list) ? (list as Service[]) : [];
}

export async function fetchTakenSlots(
  shopId: string,
  date: string,
): Promise<{ success: boolean; takenSlots: string[] }> {
  if (!shopId || !date) {
    return { success: true, takenSlots: [] };
  }
  const res = await apiFetch(
    `${zodEnv.BACKEND_URL}/bookings/taken-slots?date=${encodeURIComponent(
      date,
    )}&shopId=${encodeURIComponent(shopId)}`,
  );
  if (!res.ok) {
    throw new Error("Failed to load taken slots");
  }
  return res.json();
}

/**
 * Prefetches the public shop profile and active services catalog in parallel
 * into TanStack Query's in-memory cache. Does NOT fetch taken-slots, which
 * are deferred until the user reaches /book/appointment.
 */
export function prefetchPublicBookingBase() {
  return Promise.all([
    queryClient.prefetchQuery({
      queryKey: bookingKeys.shop,
      queryFn: fetchShop,
      staleTime: 1000 * 60 * 5,
    }),
    queryClient.prefetchQuery({
      queryKey: bookingKeys.services(),
      queryFn: () => fetchServices(),
      staleTime: 1000 * 60 * 5,
    }),
  ]);
}

// ---------------------------------------------------------------------------
// Hooks
// ---------------------------------------------------------------------------

export function useShop(options?: {
  initialData?: PublicShop;
  enabled?: boolean;
}) {
  return useQuery<PublicShop>({
    queryKey: bookingKeys.shop,
    queryFn: fetchShop,
    initialData: options?.initialData,
    enabled: options?.enabled ?? true,
    staleTime: 1000 * 60 * 5,
  });
}

export function useServices(
  options?: ServicesQueryOptions & {
    initialData?: Service[];
    enabled?: boolean;
  },
) {
  const queryOpts: ServicesQueryOptions = {
    shopId: options?.shopId,
    includeDown: options?.includeDown,
  };

  return useQuery<Service[]>({
    queryKey: bookingKeys.services(queryOpts),
    queryFn: () => fetchServices(queryOpts),
    initialData:
      options?.initialData && options.initialData.length > 0
        ? options.initialData
        : undefined,
    enabled: options?.enabled ?? true,
    staleTime: 1000 * 60 * 5,
  });
}

export function useTakenSlots(shopId: string, date: string) {
  return useQuery<{ success: boolean; takenSlots: string[] }>({
    queryKey: bookingKeys.takenSlots(shopId, date),
    queryFn: () => fetchTakenSlots(shopId, date),
    enabled: Boolean(shopId && date),
    staleTime: 1000 * 30, // 30s fresh cache for volatile booking slots
  });
}

export function useCreateBooking() {
  const qc = useQueryClient();

  return useMutation<BookingCreateResponse, Error, BookingCreateRequest>({
    mutationFn: async (payload: BookingCreateRequest) => {
      const res = await apiFetch(`${zodEnv.BACKEND_URL}/bookings/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok || !data?.success) {
        const errorMsg =
          data?.message ||
          (res.status === 409
            ? "This time slot is already booked. Please choose another."
            : "Failed to confirm booking. Please try again.");
        throw new Error(errorMsg);
      }

      return data;
    },
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({
        queryKey: bookingKeys.takenSlots(variables.shopId, variables.date),
      });
      qc.invalidateQueries({ queryKey: ["customer-bookings"] });
    },
  });
}

