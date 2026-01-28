import { useEffect, useState } from "react";
import { supabase } from "../../../supabaseClient";
import { useVendor } from "../../Context/VendorContext";

const useVendorDashboardData = () => {
  const { vendor } = useVendor();

  const [stats, setStats] = useState({
    upcomingEvents: 0,
    completedEvents: 0,
    newBookings: 0,
    activeServices: 0,
    guestRequests: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!vendor?.id) return;

    const loadDashboardStats = async () => {
      setLoading(true);

      /* Active Services */
      const { count: servicesCount } = await supabase
        .from("vendor_services")
        .select("*", { count: "exact", head: true })
        .eq("vendor_id", vendor.id)
        .eq("is_active", true);

      setStats((prev) => ({
        ...prev,
        activeServices: servicesCount || 0,
      }));

      setLoading(false);
    };

    loadDashboardStats();
  }, [vendor]);

  return { stats, loading };
};

export default useVendorDashboardData;
