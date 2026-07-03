import ncrLogisticsImg from '../assets/images/ncr_logistics_1780745828885.png';
import heavyTrailerImg from '../assets/images/heavy_trailer_1780746296343.png';
import moversTruckImg from '../assets/images/movers_truck_1780746279080.png';
import containerHighwayImg from '../assets/images/container_highway_1780746260832.png';
import jcbTrailerImg from '../assets/images/jcb-trailer-transport-services.webp';
import openTruckImg from '../assets/images/open-truck-transportation-services.webp';
import factoryShiftingImg from '../assets/images/factory-shifting-services.webp';
import oneHundredFtTrailerImg from '../assets/images/100-ft-trailer-transport-service.webp';
import sixtyFtSemiLowBedTrailerImg from '../assets/images/60ft-semi-low-bed-trailer-transport-services.webp';
import craneTransportationImg from '../assets/images/crain-transportation-services.webp';
import fullLoadTruckTransportationImg from '../assets/images/full-load-truck-transportation-service.webp';
import tempoTransportationImg from '../assets/images/tempo-transportation-service.webp';
import truckTransportationImg from '../assets/images/truck-transportation-service.webp';
import odcRoadTransportationImg from '../assets/images/odc-road-transportation-services.webp';

export interface StaticServiceItem {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  description: string;
  specs: { label: string; value: string }[];
  highlight: string;
  imageUrl: string;
}

export const DEFAULT_SERVICES: StaticServiceItem[] = [
  {
    id: "container-transport-service",
    title: "Container Transport Service",
    subtitle: "High Security Standard Closed & Multi-Axle Containers",
    tag: "Secure Container",
    description: "Our Container Transport Service is engineered to meet your high-value cargo shipment needs. We provide securely sealed, rain-proof, and fully monitored container vehicles designed to transport commercial, industrial, and retail goods across domestic freight lanes with 100% security.",
    specs: [
      { label: "Transit Network", value: "Pan India Corridor" },
      { label: "Security standard", value: "Weatherproof dual-locking" },
      { label: "Vessel Type", value: "Closed Multi-Axle Container" }
    ],
    highlight: "Weatherproof container locking systems with active route logs",
    imageUrl: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=800&h=500"
  },
  {
    id: "goods-transportation-service",
    title: "Goods Transportation Service",
    subtitle: "Flexible Commercial, Industrial & General Fleet Solutions",
    tag: "General Freight",
    description: "Highly trusted Goods Transportation Service for retail, consumer items, heavy raw materials, and finished industrial products. Enabled with a versatile fleet, we ensure timely dispatch and perfect care of consignments, delivered safely to any corner of India.",
    specs: [
      { label: "Fleet size", value: "Versatile light & heavy trucks" },
      { label: "Transit scheduling", value: "Direct point-to-point dispatch" },
      { label: "Handling style", value: "Expert personnel loading securement" }
    ],
    highlight: "Direct factory or warehouse dispatch with verified crew",
    imageUrl: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=800&h=500"
  },
  {
    id: "logistics-services-in-ncr",
    title: "Logistics Services In NCR",
    subtitle: "Delhi, Noida, Gurgaon, Ghaziabad & Faridabad Operations",
    tag: "NCR Corridor",
    description: "Tailored regional supply chain and distribution management across the National Capital Region (NCR). We help corporate houses with swift order fulfillment, local store delivery, warehouse movement, and expert heavy vehicle navigation through state border points.",
    specs: [
      { label: "Coverage", value: "Complete Delhi NCR Zones" },
      { label: "Value Addition", value: "Customs check support + warehouse logs" },
      { label: "Delivery mode", value: "24/7 entry permitted services" }
    ],
    highlight: "All-in-one terminal solution for NCR commerce routes",
    imageUrl: ncrLogisticsImg
  },
  {
    id: "ltd-transportation-service",
    title: "Ltd Transportation Service",
    subtitle: "Dedicated Contractual Carrier & Private Enterprise Cargo",
    tag: "Corporate Log",
    description: "We offer dedicated contractual transportation solutions for corporate businesses, government bodies, and long-term manufacturing partners. Our LTD fleet services run under strict SLA commitments, ensuring guaranteed vehicle availability, transparent pricing, and direct billing accounts.",
    specs: [
      { label: "Contract guarantee", value: "Guaranteed 365 Days Placement" },
      { label: "Billing cycle", value: "Direct corporate account invoicing" },
      { label: "SLA compliance", value: "100% audited safety records" }
    ],
    highlight: "Strict Service Level Agreements (SLA) & monthly billing systems",
    imageUrl: heavyTrailerImg
  },
  {
    id: "nepal-transportation",
    title: "Nepal Transportation",
    subtitle: "Cross-Border International Commercial Cargo Corridor",
    tag: "Cross-Border",
    description: "We specialize in secure cross-border land transport from major Indian cities to Nepal via major checkposts (Raxaul, Sonauli, etc.). We assist with comprehensive documentation assistance, customs clearance checking, transshipment management, and direct warehouse delivery inside Nepal.",
    specs: [
      { label: "Routes Used", value: "Major Indo-Nepal Border Points" },
      { label: "Documentation", value: "End-to-end bill-of-lading support" },
      { label: "Management", value: "Dual-country local handler agents" }
    ],
    highlight: "Customs declaration guidance & border cargo tracking portals",
    imageUrl: moversTruckImg
  },
  {
    id: "cargo-transportation-service",
    title: "Cargo Transportation Service",
    subtitle: "Long-Haul General Cargo & Express Distribution Lanes",
    tag: "Heavy Cargo",
    description: "High-volume, speed-synchronized door-to-door cargo cargo movement. We manage high-priority bulk consignments using specialized high-capacity multi-axle freight trucks. Ideal for FMCG goods, manufacturing supplies, automotive spares, and retail stock.",
    specs: [
      { label: "Express priority", value: "Double-driver relay systems" },
      { label: "Ideal Cargo", value: "FMCG, automotive & manufacturing supply" },
      { label: "Securement", value: "Full-carriage industrial lashing" }
    ],
    highlight: "Double-driver express routing to reduce transit times by up to 30%",
    imageUrl: containerHighwayImg
  },
  {
    id: "factory-shifting-services",
    title: "Factory Shifting Services",
    subtitle: "Turnkey Commercial Plant Migration & Manufacturing Tooling Relocation",
    tag: "Factory Shifting",
    description: "From assembly lines to commercial tooling setups, our total factory shifting package covers it all. We ensure zero disruption by planning step-by-step phases of dismantling, secure packing using wooden crates or bubble-wrapping, long-distance transport, and complete on-site reinstallation support.",
    specs: [
      { label: "Packaging rules", value: "Moisture-safe industrial wraps" },
      { label: "Lifting crane", value: "On-site Hydra loading cranes" },
      { label: "Migration phase", value: "Structured modular stages setup" }
    ],
    highlight: "Precision scheduling during low production hours to minimize factory downtime",
    imageUrl: factoryShiftingImg
  },
  {
    id: "industrial-relocation-service",
    title: "Industrial Relocation Service",
    subtitle: "Heavy Machine Disassembly, Plant Shifting & Machine Reinstallation",
    tag: "Plant Relocation",
    description: "Secure, structured relocations for heavy industrial plants, factories, and assembly lines. Our field technicians and coordinators manage the full process—including machinery uninstallation, special wooden-casing packing, flatbed transport, and positioning at the new location.",
    specs: [
      { label: "Relocation Target", value: "Whole factory & plant lines" },
      { label: "Packaging Grade", value: "Factory assembly wooden casings" },
      { label: "Coordination team", value: "Qualified heavy rigging engineers" }
    ],
    highlight: "All-risk cargo coverage during packing and mechanical rigging",
    imageUrl: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800&h=500"
  },
  {
    id: "tempo-transportation-service",
    title: "Tempo Transportation Service",
    subtitle: "Medium & Commercial Cargo Transport Solutions",
    tag: "Tempo Transport",
    description: "Balaji Transport provides efficient and affordable Tempo Transportation Services, ideal for moving medium-sized and commercial cargo. Our services are designed to offer flexible and timely logistics solutions for industries including retail, manufacturing, distribution, and construction. Whether it's local city transport or regional deliveries, our Tempo transport fleet ensures safe and prompt service.",
    specs: [
      { label: "Fleet size options", value: "14 feet to 22 feet vehicles" },
      { label: "Weight capacity", value: "Up to 10 Tons payload" },
      { label: "Operational scope", value: "City & regional deliveries" }
    ],
    highlight: "Nationwide network for flexible, customizable, and secure transport solutions",
    imageUrl: tempoTransportationImg
  },
  {
    id: "full-load-truck-transportation-service",
    title: "Full Load Truck Transportation Service",
    subtitle: "Reliable Full Truck Loading (FTL) Transport Services Across India",
    tag: "Full Truckload",
    description: "Balaji Transport specializes in providing Full Truck Loading (FTL) transport services across India. We offer dedicated trucks for transporting bulk cargo, machinery, construction materials, and large shipments that require a full truckload. Our FTL services are perfect for businesses looking for faster delivery and greater cost-effectiveness by using the entire truck space for their goods.",
    specs: [
      { label: "Dedicated Space", value: "Exclusive use of the entire truck" },
      { label: "Pan India", value: "Operates nationwide in all major cities" },
      { label: "Industry Fit", value: "Construction, FMCG, retail & heavy machinery" }
    ],
    highlight: "Dedicated FTL services with GPS tracking, fast transit, and direct routing",
    imageUrl: fullLoadTruckTransportationImg
  },
  {
    id: "odc-transportation-services",
    title: "ODC Transportation Services",
    subtitle: "Over-Dimensional & Heavy Machinery Bulk Load Transporter",
    tag: "ODC Freight",
    description: "Specialized transportation designed specifically for over-dimensional cargo (ODC) that exceeds standard truck dimensions. Perfect for wind turbine blades, high-density industrial boilers, railway coaches, and massive custom industrial steel structures.",
    specs: [
      { label: "Capacity limits", value: "Up to 120 Metric Tons payload" },
      { label: "Platform build", value: "Hydraulic multi-axle assemblies" },
      { label: "Safety audits", value: "Pre-surveyed low-bridge bypass route" }
    ],
    highlight: "Custom-configured climate systems and heavy load platform safety",
    imageUrl: odcRoadTransportationImg
  },
  {
    id: "trailer-transport-services",
    title: "Trailer Transport Services",
    subtitle: "Comprehensive Trailer Freight & Logistics Solutions",
    tag: "Trailer Logistics",
    description: "Balaji Transport Company specializes in professional Trailer Transport Services across India. We offer a comprehensive fleet of flatbed, high-bed, and low-bed trailers designed to transport heavy machinery, steel sections, oversized structures, and bulk commercial goods safely and efficiently.",
    specs: [
      { label: "Trailer fleet", value: "Flatbeds, Semi-lowbeds, Lowbeds" },
      { label: "Chassis build", value: "High-yield structural steel" },
      { label: "Lashing setup", value: "Heavy-duty tensioner chains & lashings" }
    ],
    highlight: "Customized route planning and secure multi-ton loading ramps",
    imageUrl: heavyTrailerImg
  },
  {
    id: "low-bed-trailer-transport-service",
    title: "Low Bed Trailer Transport Service",
    subtitle: "Heavy Machinery & Out-of-Gauge Cargo Carrier",
    tag: "Low Bed Fleet",
    description: "Balaji Transport Company offers specialized Low Bed Trailer Transport Services to accommodate extremely tall cargo, heavy mechanical loaders, excavators, plant apparatus, and structural modules. Our heavy-duty low-deck platforms maximize overhead clearance and guarantee exceptional transit stability.",
    specs: [
      { label: "Height profile", value: "Low chassis maximizing overhead safety" },
      { label: "Load process", value: "Trained mechanical low-loading ramps" },
      { label: "Axle style", value: "Multi-axle high stability system" }
    ],
    highlight: "Heavy mechanical low deck fleets operating in major industrial hubs",
    imageUrl: "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?auto=format&fit=crop&q=80&w=800&h=500"
  },
  {
    id: "heavy-load-transportation-service",
    title: "Heavy Load Transportation Service",
    subtitle: "Extreme Weight Bulk Carriage & Metal Industry Logistics",
    tag: "Heavy Tonnage",
    description: "When your cargo is dense, heavy, or multi-tonnage, we configure robust logistics lines. We carry heavy steel coils, cement structures, bulk metals, and raw machinery casting across major industrial states securely under expert supervision.",
    specs: [
      { label: "Maximum Weight", value: "Configurable up to 150 Tons" },
      { label: "Pulling Unit", value: "High-horsepower prime movers" },
      { label: "Fastening class", value: "Grade-100 metallurgical wire cables" }
    ],
    highlight: "Multi-point payload balance checks conducted during load placement",
    imageUrl: "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&q=80&w=800&h=500"
  },
  {
    id: "truck-transportation-services",
    title: "Truck Transportation Service",
    subtitle: "Secure Commercial Trucking & Freight Solutions",
    tag: "General Trucking",
    description: "Experience hassle-free commercial delivery with our specialized Truck Transportation Services. From light cargo delivery trucks to single-axle container carriers, we configure vehicle sizes to your exact business specifications, ensuring efficient fuel usage, optimal space utility, and maximum logistics economy.",
    specs: [
      { label: "Supported Volume", value: "Up to 15 Tons payload" },
      { label: "Security features", value: "Tailgate lock mechanisms" },
      { label: "Tracking Support", value: "Live SMS and GPS coordinates" }
    ],
    highlight: "Clean fleet selection for industrial, agricultural, and FMCG dispatch",
    imageUrl: truckTransportationImg
  },
  {
    id: "open-truck-transportation-service",
    title: "Open Truck Transportation Services",
    subtitle: "Reliable Open Truck Transport Services Across India",
    tag: "Open Truck Fleet",
    description: "At Balaji Transport, we provide fast and cost-effective Open Truck Transportation Services for various industries across India. Our open trucks are ideal for transporting heavy, long, and uneven-sized goods like steel pipes, rods, construction materials, machinery, and bulk cargo.",
    specs: [
      { label: "Diverse Fleet", value: "14ft, 17ft, 19ft, 22ft, 24ft, 32ft" },
      { label: "Chassis build", value: "Single & Multi-Axle Open-Body" },
      { label: "Cargo types", value: "Metal, logs, pipes, heavy machinery" }
    ],
    highlight: "Open truck fleet with GPS real-time tracking across all locations in India",
    imageUrl: openTruckImg
  },
  {
    id: "transporters-full-truck-loading-service",
    title: "Transporters Full Truck Loading Service",
    subtitle: "Premium Full Load Commercial Freight Delivery",
    tag: "Premium FTL",
    description: "As leading transporters, our Full Truck Loading Service offers exclusive vehicle placement for domestic and industrial dispatches. We route your direct, uninterrupted shipments point-to-point with total security, verified drivers, and real-time tracking updates.",
    specs: [
      { label: "Loading Class", value: "Exclusive Complete Cargo space" },
      { label: "Security Seal", value: "Digital tracking and lock seals" },
      { label: "On-time Target", value: "Guaranteed express transit corridor" }
    ],
    highlight: "Direct industrial point-to-point secure haulage with GPS routing logs",
    imageUrl: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=800&h=500"
  },
  {
    id: "transport-and-logistics-consultancy-services",
    title: "Transport and Logistics Consultancy Services",
    subtitle: "Expert Supply Chain & Transportation Consultation Services",
    tag: "Logistics Expert",
    description: "Balaji Transport offers professional Transport and Logistics Consultancy Services, helping businesses optimize their supply chains, reduce transportation costs, and streamline logistics operations. Our team of industry experts provides customized solutions for businesses across India, ensuring efficient movement of goods and services, while maximizing cost-effectiveness.",
    specs: [
      { label: "Our Focus", value: "Route optimization, warehouse design" },
      { label: "Cost saving", value: "Reduce logistics & transportation expenses" },
      { label: "Compliance", value: "Audit of licenses & regulatory filings" }
    ],
    highlight: "Strategic advice from leading logistics veterans with 20+ years expertise",
    imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800&h=500"
  },
  {
    id: "one-hundred-ft-trailer-transport-service",
    title: "100 Ft Trailer Transport Service",
    subtitle: "Pan-India Open High-Bed & Flat-Bed 100 Ft Trailer Fleet",
    tag: "100 Ft Trailer",
    description: "Balaji Transport offers specialized 100 Ft Trailer Transport Services that cater to the transportation of heavy machinery, oversized cargo, and large industrial equipment across India. Our fleet of 100 ft trailers is designed for the safe and efficient transportation of high-volume cargo.",
    specs: [
      { label: "Trailer length", value: "Up to 100ft high-capacity platforms" },
      { label: "Chassis build", value: "High-yield structural steel" },
      { label: "Tie securement", value: "Heavy-duty tensioner chains & lashings" }
    ],
    highlight: "Highly experienced operators with hills and highway certification",
    imageUrl: oneHundredFtTrailerImg
  },
  {
    id: "sixty-ft-semi-low-bed-trailer-transport-services",
    title: "60ft Semi Low Bed Trailer Transport Services",
    subtitle: "Specialized Rigid Flatbed 60ft Semi Low Bed Fleet",
    tag: "60ft Semi Low Bed",
    description: "Balaji Transport offers specialized 60ft Semi Low Bed Trailer Transport Services designed to transport oversized machinery, heavy construction equipment, and large volumetric cargo safely across India. Our dedicated fleet of semi low bed trailers ensures secure cargo lashing and optimal height clearances.",
    specs: [
      { label: "Ramp style", value: "Heavy-duty mechanical ramp load" },
      { label: "Height profile", value: "Low chassis maximizing overhead safety" },
      { label: "Axle style", value: "Multi-axle high stability system" }
    ],
    highlight: "Heavy mechanical low deck fleets operating in major industrial hubs",
    imageUrl: sixtyFtSemiLowBedTrailerImg
  },
  {
    id: "jcb-trailer-transport-services",
    title: "JCB Trailer Transport Services",
    subtitle: "Backhoes, Road Rollers, Earthmovers & Building Equipment Transit",
    tag: "JCB Logistics",
    description: "Specialized low flatbed transportation for backhoe loaders, JCBs, excavators, road rollers, and compactors. We utilize custom ramps built directly onto the transport trailer to allow safe self-loading and unloading under professional operator supervision.",
    specs: [
      { label: "Machine Compatibility", value: "Backhoes, Compactors & Loaders" },
      { label: "Lashing setup", value: "High-strength metallurgical steel chains" },
      { label: "Load process", value: "Safe ramp self-drive loading" }
    ],
    highlight: "Integrated heavy hydraulic loading ramps for rapid site logistics turnaround",
    imageUrl: jcbTrailerImg
  },
  {
    id: "trailer-services-and-logistics-services",
    title: "Trailer Services & Logistics Services",
    subtitle: "Professional Trailer Services & Logistics across Delhi NCR",
    tag: "Trailer Logistics",
    description: "Balaji Transport Company offers professional Trailer Services & Logistics Services across Delhi NCR for the transportation of oversized cargo, heavy machinery, and industrial equipment. Whether you're moving construction equipment, large modules, or machinery, our specialized fleet of trailers ensures secure and timely delivery. We cater to businesses across various industries, providing customized logistics solutions for all your transportation needs.",
    specs: [
      { label: "Trailer fleet", value: "Flatbeds, Semi-lowbeds, Lowbeds" },
      { label: "Transit area", value: "Delhi NCR and Pan-India lanes" },
      { label: "Load capacity", value: "Heavy-duty custom payloads" }
    ],
    highlight: "Customized route planning and secure multi-ton loading ramps",
    imageUrl: heavyTrailerImg
  },
  {
    id: "crane-transportation-services",
    title: "Crane Transportation Services",
    subtitle: "Mobile Cranes & Lifting Assembly Heavy Carriage Movement",
    tag: "Crane Logistics",
    description: "Moving heavy mobile cranes, crawler cranes, and heavy lifting accessories safely to your work sites. We also assist with flatbed trailer configurations specifically designed for transporting heavy boom segments, counterweights, and lattice crane segments.",
    specs: [
      { label: "Lifting assets", value: "All-sized hydraulic crane movement" },
      { label: "Rigging standards", value: "Certified heavy hoist rigging" },
      { label: "Flatbed support", value: "Special support plates for booms" }
    ],
    highlight: "Specialized boom supports to prevent hydraulic pressure drops while in transit",
    imageUrl: craneTransportationImg
  },
  {
    id: "heavy-truck-transportation-services",
    title: "Heavy Truck Transportation Services",
    subtitle: "Multi-Axle & Heavy Duty Long-Haul Fleet",
    tag: "Heavy Fleet",
    description: "Our Heavy Truck Transportation Services are fully optimized to carry high-volume industrial consignments, manufacturing plant machinery, raw materials, steel pipes, and massive general cargo. Backed by a powerful fleet of mechanical multi-axle freight carriers and expert drivers, we offer 100% compliance, GPS-linked real-time tracking, and verified point-to-point secure transit operations across India.",
    specs: [
      { label: "Fleet size", value: "Multi-axle & semi-trailer units" },
      { label: "Transit scheduling", value: "Direct terminal placement" },
      { label: "Safety standard", value: "Verified heavy lashing logs" }
    ],
    highlight: "Advanced route feasibility mapping and audited secure freighting",
    imageUrl: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=800&h=500"
  }
];
