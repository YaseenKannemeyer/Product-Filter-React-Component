import { useState } from "react";
import { ChevronDown, Menu } from "lucide-react";

type FilterNavProps = {
    filters: string[];
    onChange?: (active: string) => void;
};

export default function FilterNav({ filters, onChange }: FilterNavProps) {
    const [active, setActive] = useState(filters[0]);
    const [isOpen, setIsOpen] = useState(false);
    const [showSidebar, setShowSidebar] = useState(true);

    const [openSections, setOpenSections] = useState<Record<string, boolean>>({
        sort: false,
        gender: false,
        kids: false,
        price: false,
        sale: false,
        color: false,
        height: false,
        collection: false,
        nav: true,
    });

    const toggleSection = (key: string) => {
        setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const handleClick = (filter: string) => {
        setActive(filter);
        onChange?.(filter);
    };

    const acgColors = [
  "#FF7334", // Nike Orange
  "#000000", // Black
  "#FFFFFF", // White
  "#1C1C1C", // Dark Gray
  "#808080", // Gray
  "#0072CE", // Blue
  "#008000", // Green
  "#FFD700", // Gold
  "#8B4513", // Brown
];


    const FiltersContent = (
        <div className="space-y-6">
            {/* Navigation */}
            <section>
                <ul className="flex flex-col space-y-2">
                    {filters.map((filter) => (
                        <li key={filter}>
                            <button
                                onClick={() => handleClick(filter)}
                                className={`text-left text-sm font-medium px-3 py-2 rounded transition-colors ${active === filter
                                        ? "text-[#FF7334] bg-[#FFF2E8]"
                                        : "text-gray-700 hover:text-[#FF7334] hover:bg-gray-100"
                                    }`}
                            >
                                {filter}
                            </button>
                        </li>
                    ))}
                </ul>
            </section>

            {/* Collapsible Sections */}
            {[
                { key: "sort", label: "Sort by", options: ["Featured", "Newest", "Price: High-Low", "Price: Low-High"], type: "radio" },
                { key: "gender", label: "Gender", options: ["Men", "Women", "Unisex"], type: "checkbox" },
                { key: "kids", label: "Kids", options: ["Boys", "Girls"], type: "checkbox" },
                { key: "price", label: "Shop by Price", options: ["R 1 799.95 – R 12 999.95", "Over R 1 799.95"], type: "checkbox" },
                { key: "sale", label: "Sale & Offers", options: ["Sale"], type: "checkbox" },
                { key: "color", label: "Color", options: acgColors, type: "color" },

                { key: "height", label: "Shoe Height", options: ["Low Top", "High Top"], type: "checkbox" },
                { key: "collection", label: "Collection", options: ["Nike Air1", "Nike Air2"], type: "checkbox" },
            ].map(({ key, label, options, type }) => (
                <section key={key}>
                    <button
                        onClick={() => toggleSection(key)}
                        className="w-full flex justify-between items-center font-semibold text-white text-sm hover:text-[#FF7334] transition-colors"
                    >
                        {label}
                        <ChevronDown
                            className={`h-4 w-4 transition-transform ${openSections[key] ? "rotate-180 text-[#FF7334]" : ""
                                }`}
                        />
                    </button>

                    {openSections[key] && (
                        <div
                            className={`mt-4 ${type === "color" ? "grid grid-cols-6 gap-3" : "space-y-2 text-sm"
                                }`}
                        >
                            {type === "color" ? (
                                // Color buttons
                                options.map((color, i) => (
                                    <button
                                        key={i}
                                        style={{ backgroundColor: color }}
                                        className="w-8 h-8 rounded-full border border-gray-300 hover:ring-2 hover:ring-[#FF7334] transition"
                                    />
                                ))
                            ) : (
                                // Radio / Checkbox options
                                options.map((item, i) => (
                                    <label
                                        key={typeof item === "string" ? item : i}
                                        className="flex items-center gap-3 text-white text-sm"
                                    >
                                        <input
                                            type={type as "radio" | "checkbox"}
                                            name={key}
                                            defaultChecked={i === 0 && type === "radio"}
                                            className="accent-[#FF7334]"
                                        />
                                        {typeof item === "string" || typeof item === "number" ? item : null}
                                    </label>
                                ))
                            )}
                        </div>
                    )}

                </section>
            ))}
        </div>
    );

    return (
        <>
            {/* Mobile Nav */}
            <nav className="w-full border-b border-gray-200 lg:hidden bg-black">
                <div className="px-4">
                    <ul className="flex gap-6 py-3 overflow-x-auto flex-nowrap scrollbar-hide">
                        {filters.map((filter) => (
                            <li key={filter} className="flex-shrink-0">
                                <button
                                    onClick={() => handleClick(filter)}
                                    className={`pb-2 text-sm font-semibold whitespace-nowrap transition-colors ${active === filter
                                            ? "text-[#FF7334] border-b-2 border-[#FF7334]"
                                            : "text-gray-300 hover:text-white"
                                        }`}
                                >
                                    {filter}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </nav>

            {/* Mobile Filter Button */}
            <button
                onClick={() => setIsOpen(true)}
                className="lg:hidden px-4 py-2 text-sm font-semibold text-white bg-[#FF7334] rounded-full hover:opacity-90 transition"
            >
                Filter
            </button>

            {/* Desktop Filter Toggle Button */}
            <div className="hidden lg:block mb-4 px-6">
                <button
                    onClick={() => setShowSidebar((prev) => !prev)}
                    className="flex items-center gap-2 px-4 py-2 bg-black text-white hover:bg-gray-900 rounded-full font-semibold transition"
                >
                    <Menu className="w-4 h-4" />
                    {showSidebar ? "Hide Filters" : "Show Filters"}
                </button>
            </div>

            {/* Desktop Sidebar */}
            {showSidebar && (
                <aside className="hidden lg:flex lg:flex-col lg:w-72 bg-black border-r border-gray-800">
                    <div className="flex-1 overflow-y-auto p-6 space-y-6">{FiltersContent}</div>

                    <div className="p-6 border-t border-gray-800">
                        <button className="w-full bg-[#FF7334] text-white py-3 rounded-full font-semibold hover:opacity-90 transition lg:hidden">
                            Apply Filters
                        </button>
                    </div>
                </aside>
            )}

            {/* Mobile Overlay */}
            {isOpen && (
                <div className="fixed inset-0 z-50 bg-black/60 lg:hidden">
                    <div className="absolute inset-0 bg-black text-white flex flex-col">
                        <div className="flex justify-between items-center p-4 border-b border-gray-700">
                            <h2 className="font-semibold text-lg">Filters</h2>
                            <button onClick={() => setIsOpen(false)} className="text-white text-xl">✕</button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6">{FiltersContent}</div>

                        <div className="p-4 border-t border-gray-700">
                            <button className="w-full bg-[#FF7334] text-white py-3 rounded-full font-semibold hover:opacity-90 transition">
                                Apply Filters
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
