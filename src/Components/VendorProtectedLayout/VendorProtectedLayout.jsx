import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { supabase } from "../../supabaseClient";
import DashboardLayout from "../VendorDashboard/DashboardLayout";
import { VendorProvider } from "../Context/VendorContext";

const VendorProtectedLayout = () => {
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let mounted = true;

    const authorizeVendor = async () => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (!session?.user) {
          mounted && setStatus("unauth");
          return;
        }

        const userId = session.user.id;

        // 1️⃣ Verify role
        const { data: userProfile } = await supabase
          .from("users")
          .select("role")
          .eq("id", userId)
          .single();

        if (!userProfile || userProfile.role !== "vendor") {
          mounted && setStatus("unauth");
          return;
        }

        // 2️⃣ Check vendor registration (DB is source of truth)
        const { data: vendor } = await supabase
          .from("vendors")
          .select("id")
          .eq("user_id", userId)
          .maybeSingle();

        if (!vendor) {
          mounted && setStatus("register");
          return;
        }

        mounted && setStatus("dashboard");
      } catch (err) {
        console.error("Vendor auth error:", err);
        mounted && setStatus("unauth");
      }
    };

    authorizeVendor();
    return () => (mounted = false);
  }, []);

  if (status === "loading") return null;

  if (status === "unauth")
    return <Navigate to="/vendor-signup" replace />;

  if (status === "register")
    return <Navigate to="/vendor-registration" replace />;

  return (
    <VendorProvider>
      <DashboardLayout />
    </VendorProvider>
  );
};

export default VendorProtectedLayout;
