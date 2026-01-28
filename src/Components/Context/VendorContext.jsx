import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../../supabaseClient";

const VendorContext = createContext(null);

export const VendorProvider = ({ children }) => {
  const [vendor, setVendor] = useState(null);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  let mounted = true;

  const loadVendor = async () => {
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session?.user) {
        return;
      }

      // 1️⃣ Vendor profile
      const { data: vendorData, error: vendorErr } = await supabase
        .from("vendors")
        .select("*")
        .eq("user_id", session.user.id)
        .maybeSingle();

      if (vendorErr) {
  console.error("Vendor fetch error:", vendorErr);
  return;
}

      if (!mounted) return;

      setVendor(vendorData);

      /* ================= STATS ================= */

      const { data: serviceRows } = await supabase
        .from("vendor_services")
        .select("id")
        .eq("vendor_id", vendorData.id);

      const serviceIds = serviceRows?.map((s) => s.id) || [];

      let totalBookings = 0;
      let totalRevenue = 0;

      if (serviceIds.length > 0) {
        const { count } = await supabase
          .from("bookings")
          .select("id", { count: "exact", head: true })
          .in("vendor_service_id", serviceIds);

        totalBookings = count || 0;

        const { data: revenueRows } = await supabase
          .from("bookings")
          .select("total_amount")
          .eq("payment_status", "paid")
          .in("vendor_service_id", serviceIds);

        totalRevenue =
          revenueRows?.reduce(
            (sum, r) => sum + Number(r.total_amount || 0),
            0
          ) || 0;
      }

      setStats({
        totalServices: serviceIds.length,
        totalBookings,
        totalRevenue,
        avgRating: vendorData.avg_rating || 0,
        reviewCount: vendorData.review_count || 0,
      });
    } catch (err) {
      console.error("VendorContext error:", err);
    } finally {
      // 🔥 THIS IS THE MOST IMPORTANT LINE
      mounted && setLoading(false);
    }
  };

  loadVendor();

  return () => {
    mounted = false;
  };
}, []);


  return (
    <VendorContext.Provider value={{ vendor, stats, loading }}>
      {children}
    </VendorContext.Provider>
  );
};

export const useVendor = () => {
  const context = useContext(VendorContext);
  if (!context) {
    throw new Error("useVendor must be used inside VendorProvider");
  }
  return context;
};
