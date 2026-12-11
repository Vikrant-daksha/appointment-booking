import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "../lib/queryClient.ts";
import { useShop, useServices } from "../hooks/useBookingData.ts";

function BookPageContent() {
  const { data: shop, isLoading: isShopLoading, error: shopError } = useShop();
  const { data: services = [] } = useServices();

  if (shopError) {
    return (
      <div>
        {shopError instanceof Error ? shopError.message : "Failed to load"}
      </div>
    );
  }
  if (isShopLoading && !shop) return <div>Loading…</div>;
  if (!shop) return <div>Loading…</div>;

  return (
    <div>
      <h1>{shop.shopName}</h1>
      <p>{shop.location}</p>
      <p>{shop.phone}</p>
      <h2>Opening timings</h2>
      <ul>
        {Object.entries(shop.openingTimings).map(([day, time]) => (
          <li key={day}>
            {day}: {time}
          </li>
        ))}
      </ul>
      {shop.shopImages?.length && (
        <>
          <h2>Shop images</h2>
          <ul>
            {shop.shopImages.map((src) => (
              <li key={src}>
                <img src={src} alt="" />
              </li>
            ))}
          </ul>
        </>
      )}
      <h2>Services</h2>
      <ul>
        {services.map((svc) => (
          <li key={svc.id ?? svc._id}>
            <h3>{svc.serviceName}</h3>
            {svc.basePrice !== undefined && svc.basePrice !== null && (
              <p>
                <strong>Base Price:</strong>{" "}
                {typeof svc.basePrice === "number"
                  ? `₹${svc.basePrice}`
                  : svc.basePrice.toString().startsWith("₹")
                    ? svc.basePrice
                    : `₹${svc.basePrice}`}
              </p>
            )}
            <p>{svc.serviceType}</p>
            <p>{svc.serviceDuration}</p>
            {svc.serviceImages?.length && (
              <ul>
                {svc.serviceImages.map((src: string) => (
                  <li key={src}>
                    <img src={src} alt="" />
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function BookPage() {
  return (
    <QueryClientProvider client={queryClient}>
      <BookPageContent />
    </QueryClientProvider>
  );
}
