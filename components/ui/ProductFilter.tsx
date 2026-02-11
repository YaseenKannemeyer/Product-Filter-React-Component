import FilterNav from "@/components/FilterNav";

export default function ProductFilter() {
  const filters = [ "Shoes", "Hoodies", "Accessories", "T-Shirts", "Pants", "Hats", "Bags ", "Watches", "Jewelry"];

  return (
    <div>
      <FilterNav
        filters={filters}
        
      />

      {/* Content goes here */}
    </div>
  );
}
