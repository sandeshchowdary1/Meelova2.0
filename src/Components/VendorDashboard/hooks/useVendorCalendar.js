import { useEffect, useState } from "react";
import { supabase } from "../../../supabaseClient";

const formatISO = (date) => date.toISOString().slice(0, 10);

const useVendorCalendar = (vendorId, currentDate) => {
  const [calendarMap, setCalendarMap] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!vendorId) return;

    const loadCalendar = async () => {
      setLoading(true);

      const year = currentDate.getFullYear();
      const month = currentDate.getMonth();

      const start = formatISO(new Date(year, month, 1));
      const end = formatISO(new Date(year, month + 1, 0));

      const { data, error } = await supabase
        .from("vendor_calendar")
        .select("date, status, price")
        .eq("vendor_id", vendorId)
        .gte("date", start)
        .lte("date", end);

      if (error) {
        console.error("Calendar load error:", error);
        setLoading(false);
        return;
      }

      const map = {};
      data.forEach((row) => {
        map[row.date] = {
          status: row.status,
          price: row.price,
        };
      });

      setCalendarMap(map);
      setLoading(false);
    };

    loadCalendar();
  }, [vendorId, currentDate]);

  return { calendarMap, loading };
};

export default useVendorCalendar;
