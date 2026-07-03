import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { getFirestoreServices, saveInquiry } from '../lib/servicesStore';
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
import { 
  Truck, 
  Layers, 
  Settings, 
  Compass, 
  Home, 
  ShieldCheck, 
  ArrowRight, 
  FileText, 
  CheckCircle, 
  Grid, 
  LayoutList, 
  Activity, 
  MapPin, 
  Wrench, 
  Container,
  Globe,
  Boxes,
  ArrowLeft,
  ArrowUp,
  Phone,
  Check,
  ChevronDown
} from 'lucide-react';

interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  description: string;
  specs: { label: string; value: string }[];
  highlight: string;
  icon: React.ReactNode;
  imageUrl: string;
}

interface ServicesProps {
  onNavigateToQuote?: () => void;
}

export default function Services({ onNavigateToQuote }: ServicesProps) {
  const [activeTab, setActiveTab] = useState<'directory' | 'grid'>('directory');
  const [selectedServiceId, setSelectedServiceId] = useState<string>('container-transport-service');
  const [viewingFullDetailId, setViewingFullDetailId] = useState<string | null>(null);

  // Dedicated Inquiry Form state
  const [inquiryForm, setInquiryForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    loadingPoint: '',
    deliveryAt: '',
    goodList: '',
    message: ''
  });
  const [inquiryErrors, setInquiryErrors] = useState<any>({});
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [bookingId, setBookingId] = useState('');

  const submitInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors: any = {};
    if (!inquiryForm.fullName.trim()) errors.fullName = 'Full Name is required';
    if (!inquiryForm.phone.trim()) {
      errors.phone = 'Phone number is required';
    } else if (!/^[0-9\s-]{10,12}$/.test(inquiryForm.phone.trim())) {
      errors.phone = 'Please enter a valid (10-12 digit) phone number';
    }
    if (!inquiryForm.loadingPoint.trim()) errors.loadingPoint = 'Loading point is required';
    if (!inquiryForm.deliveryAt.trim()) errors.deliveryAt = 'Delivery point is required';
    if (Object.keys(errors).length > 0) {
      setInquiryErrors(errors);
      return;
    }
    setInquiryErrors({});
    
    const generatedBid = 'BTC-GTS-' + Math.floor(1000 + Math.random() * 9000);
    setBookingId(generatedBid);
    
    try {
      await saveInquiry({
        name: inquiryForm.fullName.trim(),
        phone: inquiryForm.phone.trim(),
        fromCity: inquiryForm.loadingPoint.trim(),
        toCity: inquiryForm.deliveryAt.trim(),
        message: `Goods: ${inquiryForm.goodList.trim() || 'Unspecified'}. message: ${inquiryForm.message.trim() || 'N/A'}`,
        source: 'services_page',
        bookingId: generatedBid
      });
    } catch (error) {
      console.error(error);
    }
    
    setInquirySubmitted(true);
  };

  const scrollToForm = () => {
    if (onNavigateToQuote) {
      onNavigateToQuote();
    } else {
      const el = document.getElementById('lead-form-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const servicesList: ServiceItem[] = [
    {
      id: "container-transport-service",
      title: "Container Transport Service",
      subtitle: "High Security Standard Closed & Multi-Axle Containers",
      tag: "Secure Container",
      description: "Our Container Transport Service is engineered to meet your high-value cargo shipment needs. We provide securely sealed, rain-proof, and fully monitored container vehicles designed to transport commercial, industrial, and retail goods across domestic freight lanes with 100% security.",
      icon: <Container className="w-5 h-5 text-[#F97316]" />,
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
      icon: <Truck className="w-5 h-5 text-[#F97316]" />,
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
      icon: <MapPin className="w-5 h-5 text-[#F97316]" />,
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
      icon: <ShieldCheck className="w-5 h-5 text-[#F97316]" />,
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
      icon: <Globe className="w-5 h-5 text-[#F97316]" />,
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
      icon: <Boxes className="w-5 h-5 text-[#F97316]" />,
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
      icon: <Home className="w-5 h-5 text-[#F97316]" />,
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
      icon: <Wrench className="w-5 h-5 text-[#F97316]" />,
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
      icon: <Compass className="w-5 h-5 text-[#F97316]" />,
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
      icon: <Truck className="w-5 h-5 text-[#F97316]" />,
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
      icon: <Layers className="w-5 h-5 text-[#F97316]" />,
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
      icon: <Container className="w-5 h-5 text-[#F97316]" />,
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
      icon: <Container className="w-5 h-5 text-[#F97316]" />,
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
      icon: <Activity className="w-5 h-5 text-[#F97316]" />,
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
      icon: <Truck className="w-5 h-5 text-[#F97316]" />,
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
      icon: <Truck className="w-5 h-5 text-[#F97316]" />,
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
      icon: <Truck className="w-5 h-5 text-[#F97316]" />,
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
      icon: <Settings className="w-5 h-5 text-[#F97316]" />,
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
      icon: <Container className="w-5 h-5 text-[#F97316]" />,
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
      icon: <Container className="w-5 h-5 text-[#F97316]" />,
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
      icon: <Activity className="w-5 h-5 text-[#F97316]" />,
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
      icon: <Layers className="w-5 h-5 text-[#F97316]" />,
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
      description: "Moving heavy mobile cranes, crawler cranes, and heavy lifting accessories safely to your work sites. We also assist with flatbed trailer configurations specifically designed for transporting heavy boom sections, counterweights, and lattice crane segments.",
      icon: <Settings className="w-5 h-5 text-[#F97316]" />,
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
      icon: <Truck className="w-5 h-5 text-[#F97316]" />,
      specs: [
        { label: "Fleet size", value: "Multi-axle & semi-trailer units" },
        { label: "Transit scheduling", value: "Direct terminal placement" },
        { label: "Safety standard", value: "Verified heavy lashing logs" }
      ],
      highlight: "Advanced route feasibility mapping and audited secure freighting",
      imageUrl: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=800&h=500"
    }
  ];

  const [liveServicesList, setLiveServicesList] = useState<ServiceItem[]>(servicesList);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    const fetchServices = async () => {
      setLoading(true);
      try {
        const dbItems = await getFirestoreServices();
        if (active) {
          if (dbItems && dbItems.length > 0) {
            // Merge static servicesList (24 items) with corresponding database overrides
            const merged = servicesList.map(staticItem => {
              const dbItem = dbItems.find(d => d.id === staticItem.id);
              if (dbItem) {
                return {
                  ...staticItem,
                  title: dbItem.title || staticItem.title,
                  subtitle: dbItem.subtitle || staticItem.subtitle,
                  tag: dbItem.tag || staticItem.tag,
                  description: dbItem.description || staticItem.description,
                  specs: dbItem.specs || staticItem.specs,
                  highlight: dbItem.highlight || staticItem.highlight,
                  imageUrl: dbItem.imageUrl || staticItem.imageUrl,
                };
              }
              return staticItem;
            });

            // Find and append any completely custom services created in Admin that are not in the static list
            const customDbItems = dbItems.filter(d => !servicesList.some(s => s.id === d.id))
              .map(item => ({
                ...item,
                icon: <Truck className="w-5 h-5 text-[#F97316]" />
              }));

            const finalCollection = [...merged, ...customDbItems];
            setLiveServicesList(finalCollection);

            if (!finalCollection.some(s => s.id === selectedServiceId)) {
              // Ensure selected ID exists in the final collection
              const matchId = finalCollection.find(s => s.id === selectedServiceId)?.id || finalCollection[0].id;
              setSelectedServiceId(matchId);
            }
          } else {
            setLiveServicesList(servicesList);
          }
        }
      } catch (err) {
        console.error('Error fetching dynamic services catalog:', err);
        if (active) setLiveServicesList(servicesList);
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchServices();
    return () => { active = false; };
  }, []);

  const currentService = liveServicesList.find(s => s.id === selectedServiceId) || liveServicesList[0];  if (viewingFullDetailId) {
    const activeServiceId = viewingFullDetailId;
    const activeService = liveServicesList.find(s => s.id === activeServiceId) || liveServicesList[0];
    const isContainer = activeServiceId === 'container-transport-service';
    
    // Explicit title resolution for any custom alias service IDs
    const activeServiceDisplayName = 
      activeServiceId === 'industrial-relocation-service' ? "Industrial Relocation Services" :
      activeServiceId === 'factory-shifting-services' ? "Factory Shifting Services" :
      activeServiceId === 'heavy-truck-transportation-services' ? "Heavy Truck Transportation Services" :
      activeServiceId === 'truck-transportation-services' ? "Truck Transportation Services" :
      activeServiceId === 'open-truck-transportation-service' ? "Open Truck Transportation Services" :
      activeService.title;
    
    // Theme color styles - Orange-themed globally matching the website color
    const themeColorHex = '#F97316';
    const themeTextClass = 'text-[#F97316]';
    const themeBgClass = 'bg-[#F97316]';
    const themeBgHoverClass = 'hover:bg-[#ea580c]';
    const themeBorderClass = 'border-[#F97316]';
    const themeBgTenClass = 'bg-[#F97316]/10';
    const themeGradientFromClass = 'from-[#F97316]/5';
    const themeFillClass = 'text-[#F97316] fill-[#F97316]';
    const themeSubTextClass = 'text-orange-100';
    const themeBannerBgClass = 'bg-[#F97316]';
    const checkBgClass = 'bg-[#F97316]/10 text-[#F97316]';

    return (
      <section id="services-section" className="bg-[#F8FAFC] text-[#1E3A8A] py-6 relative font-sans">
        {/* Real-time floating WhatsApp button exactly on bottom left */}
        <div className="fixed bottom-6 left-6 z-50">
          <a 
            href="https://api.whatsapp.com/send/?phone=919355548597&text=Hi%2C%20I%20want%20to%20inquire%20about%20Services&type=phone_number&app_absent=0" 
            target="_blank" 
            rel="noreferrer"
            className="flex items-center justify-center w-14 h-14 bg-[#25D366] rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all text-white group"
            title="Chat with us"
          >
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="12" fill="#25D366" />
              <path fillRule="evenodd" clipRule="evenodd" d="M12.011 4.791c-3.791 0-6.877 3.085-6.877 6.877 0 1.309.369 2.533 1.002 3.582L5.19 20h4.869c1.011.587 2.181.925 3.432.925 3.791 0 6.877-3.085 6.877-6.877 0-3.792-3.086-6.878-6.877-6.878zm3.266 9.2c-.156.44-.768.818-1.252.907-.333.061-.764.111-2.203-.489-1.843-.768-3.03-2.646-3.123-2.77-.091-.122-.705-.953-.705-1.819 0-.865.442-1.288.619-1.467.142-.144.372-.217.599-.217.075 0 .144.004.205.008.18.008.272.018.39.296.148.35.506 1.232.55 1.325.044.092.075.2.012.323-.061.124-.093.202-.185.308-.093.107-.194.238-.277.321-.089.096-.182.201-.08.38.103.179.458.756.982 1.225.676.607 1.246.797 1.423.886.177.09.28.075.383-.044.103-.12.443-.52.56-.701.119-.181.237-.151.397-.09.161.061 1.017.481 1.19.569.174.088.291.13.332.202.041.076-.007.38-.163.818z" fill="#FFFFFF" />
            </svg>
          </a>
        </div>

        {/* 1. SCREEN-EXACT BANNER HEADER OF CONTAINER TRUCKS WITH OVERLAY */}
         <div className="relative h-64 sm:h-80 w-full overflow-hidden flex flex-col justify-center px-4 sm:px-8 lg:px-16 rounded-3xl" style={{
          backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.85), rgba(0,0,0,0.45)), url("https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=1200&h=650")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}>
          {/* Breadcrumbs & Title */}
          <div className="max-w-7xl mx-auto w-full z-10 space-y-4">
            <button 
              onClick={() => {
                setViewingFullDetailId(null);
                window.scrollTo({ top: 300, behavior: 'smooth' });
              }}
              className={`inline-flex items-center gap-2 text-xs font-bold ${themeTextClass} hover:text-white bg-white/95 hover:bg-white/20 hover:border-white/20 px-4 py-2 rounded-xl border border-zinc-200 transition-all cursor-pointer shadow-sm`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Services Catalog</span>
            </button>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight uppercase animate-fade-in">
              {activeServiceDisplayName}
            </h1>

            {/* Breadcrumb row matching the screenshot with green/orange arrow */}
            <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-300">
              <span onClick={() => setViewingFullDetailId(null)} className="hover:text-white cursor-pointer transition-colors">Home</span>
              <span className={`${themeTextClass} font-bold`}>&gt;</span>
              <span className="text-white font-bold">{activeServiceDisplayName}</span>
            </div>
          </div>
        </div>

        {/* 2. DUAL-COLUMN GRID WORKSPACE */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT COLUMN: Texts + Interactive fleet photo + Standout points */}
            <div className="lg:col-span-8 space-y-8">
              
              <div className="space-y-4 font-sans">
                {activeServiceId === 'logistics-services-in-ncr' ? (
                  <>
                    <h2 className="text-xl sm:text-2xl font-black text-[#1E3A8A] leading-tight tracking-tight border-b border-zinc-200 pb-3">
                      Comprehensive Logistics Services in NCR
                    </h2>
                    
                    <p className="text-xs sm:text-sm text-[#4A524D] leading-relaxed font-semibold">
                      Balaji Transport offers top-notch <span className="text-[#1E3A8A] font-extrabold">Logistics Services in the NCR (National Capital Region)</span>, catering to transportation, warehousing, and supply chain management needs for businesses across Delhi, Gurgaon, Noida, and Faridabad. Whether you're a small enterprise or a large corporation, our logistics solutions ensure efficient and reliable delivery of goods within the NCR region and beyond.
                    </p>
                  </>
                ) : activeServiceId === 'ltd-transportation-service' ? (
                  <>
                    <h2 className="text-xl sm:text-2xl font-black text-[#1E3A8A] leading-tight tracking-tight border-b border-zinc-200 pb-3">
                      Reliable LTD Transportation Services Across India
                    </h2>
                    
                    <p className="text-xs sm:text-sm text-[#4A524D] leading-relaxed font-semibold">
                      Balaji Transport offers exceptional <span className="text-[#1E3A8A] font-extrabold">LTD Transportation Services</span> tailored to meet the demands of industries requiring transportation of large, heavy, and oversized cargo. Whether it's construction equipment, industrial machinery, or project cargo, our team ensures that every shipment is handled with care and arrives safely at its destination.
                    </p>
                  </>
                ) : activeServiceId === 'nepal-transportation' ? (
                  <>
                    <h2 className="text-xl sm:text-2xl font-black text-[#1E3A8A] leading-tight tracking-tight border-b border-zinc-200 pb-3">
                      Trusted Nepal Transportation Services
                    </h2>
                    
                    <p className="text-xs sm:text-sm text-[#4A524D] leading-relaxed font-semibold">
                      Balaji Transport provides seamless <span className="text-[#1E3A8A] font-extrabold">Nepal Transportation Services</span>, specializing in cross-border logistics between India and Nepal. Whether you need to transport commercial goods, raw materials, or heavy equipment, our experienced team ensures fast, reliable, and secure delivery to and from Nepal.
                    </p>
                  </>
                ) : activeServiceId === 'cargo-transportation-service' ? (
                  <>
                    <h2 className="text-xl sm:text-2xl font-black text-[#1E3A8A] leading-tight tracking-tight border-b border-zinc-200 pb-3">
                      Dependable Cargo Transportation Services in India
                    </h2>
                    
                    <p className="text-xs sm:text-sm text-[#4A524D] leading-relaxed font-semibold">
                      Balaji Transport is a trusted name for <span className="text-[#1E3A8A] font-extrabold">Cargo Transportation Services</span> across India, offering tailored logistics solutions for commercial, retail, and industrial needs. Whether you need to move bulk goods or sensitive materials, our experienced team ensures secure and on-time delivery using a wide fleet of cargo vehicles.
                    </p>
                  </>
                ) : activeServiceId === 'industrial-relocation-service' ? (
                  <>
                    <h2 className="text-xl sm:text-2xl font-black text-[#1E3A8A] leading-tight tracking-tight border-b border-zinc-200 pb-3">
                      Industrial Relocation Services
                    </h2>
                    
                    <p className="text-xs sm:text-sm text-[#4A524D] leading-relaxed font-semibold">
                      Balaji Transport offers expert <span className="text-[#1E3A8A] font-extrabold">Industrial Relocation Services</span> to ensure the smooth and efficient transfer of factories, manufacturing units, and large industrial setups. We specialize in moving heavy machinery, production lines, and entire facilities across India with minimal downtime. Our experienced team handles everything from disassembly to reassembly, offering seamless relocation for your business.
                    </p>
                  </>
                ) : activeServiceId === 'factory-shifting-services' ? (
                  <>
                    <h2 className="text-xl sm:text-2xl font-black text-[#1E3A8A] leading-tight tracking-tight border-b border-zinc-200 pb-3">
                      Factory Shifting Services
                    </h2>
                    
                    <p className="text-xs sm:text-sm text-[#4A524D] leading-relaxed font-semibold">
                      Balaji Transport offers reliable and efficient <span className="text-[#1E3A8A] font-extrabold">Factory Shifting Services</span> to help businesses relocate their entire operations, machinery, and equipment. We understand the complexities involved in shifting large industrial setups, and our expert team ensures a seamless transition with minimal downtime. Whether you are moving to a larger facility or relocating to a new city, we provide end-to-end solutions that guarantee the safe and secure transport of all factory assets.
                    </p>
                  </>
                ) : activeServiceId === 'tempo-transportation-service' ? (
                  <>
                    <h2 className="text-xl sm:text-2xl font-black text-[#1E3A8A] leading-tight tracking-tight border-b border-zinc-200 pb-3">
                      Tampo Transport Services
                    </h2>
                    
                    <p className="text-xs sm:text-sm text-[#4A524D] leading-relaxed font-semibold">
                      Balaji Transport provides efficient and affordable <span className="text-[#1E3A8A] font-extrabold">Tampo Transport Services</span>, ideal for moving medium-sized and commercial cargo. Our services are designed to offer flexible and timely logistics solutions for industries including retail, manufacturing, distribution, and construction. Whether it's local city transport or regional deliveries, our Tampo transport fleet ensures safe and prompt service.
                    </p>
 
                    <div className="space-y-3 pt-2">
                      <p className="text-xs sm:text-sm text-[#1E3A8A] font-black uppercase tracking-wide">
                        We offer a wide range of tampo options to meet your logistics needs :-
                      </p>
                      <ul className="list-disc pl-5 text-xs sm:text-sm text-[#4A524D] font-bold space-y-2">
                        <li>We can provide 14 feet to 22 feet tampo vehicles, suitable for transporting a variety of commercial cargo, industrial goods, and business consignments.</li>
                        <li>Our Tampo vehicles come with a weight capacity of up to 10 Tons, making them ideal for medium-weight loads requiring efficient and dependable transport solutions.</li>
                      </ul>
                    </div>
                  </>
                ) : activeServiceId === 'full-load-truck-transportation-service' ? (
                  <>
                    <h2 className="text-xl sm:text-2xl font-black text-[#1E3A8A] leading-tight tracking-tight border-b border-zinc-200 pb-3">
                      Reliable Full Truck Loading (FTL) Transport Services Across India
                    </h2>
                    
                    <p className="text-xs sm:text-sm text-[#4A524D] leading-relaxed font-semibold">
                      Balaji Transport specializes in providing <span className="text-[#1E3A8A] font-extrabold">Full Truck Loading (FTL)</span> transport services across India. We offer dedicated trucks for transporting bulk cargo, machinery, construction materials, and large shipments that require a full truckload. Our FTL services are perfect for businesses looking for faster delivery and greater cost-effectiveness by using the entire truck space for their goods.
                    </p>
                  </>
                ) : activeServiceId === 'odc-transportation-services' ? (
                  <>
                    <h2 className="text-xl sm:text-2xl font-black text-[#1E3A8A] leading-tight tracking-tight border-b border-zinc-200 pb-3">
                      ODC Transportation Services
                    </h2>
                    
                    <p className="text-xs sm:text-sm text-[#4A524D] leading-relaxed font-semibold">
                      ODC (Over-Dimensional Cargo) Transportation Services are specialized logistics solutions designed to safely and efficiently transport large, heavy, or irregularly shaped cargo. This service ensures that over-dimensional goods are handled with the utmost care, employing the right equipment and routing for safe transit across India.
                    </p>
                  </>
                ) : activeServiceId === 'one-hundred-ft-trailer-transport-service' ? (
                  <>
                    <h2 className="text-xl sm:text-2xl font-black text-[#1E3A8A] leading-tight tracking-tight border-b border-zinc-200 pb-3">
                      100 Ft Trailer Transport Service
                    </h2>
                    
                    <p className="text-xs sm:text-sm text-[#4A524D] leading-relaxed font-semibold">
                      Balaji Transport offers specialized <span className="text-[#1E3A8A] font-extrabold">100 Ft Trailer Transport Services</span> that cater to the transportation of heavy machinery, oversized cargo, and large industrial equipment across India. Our fleet of 100 ft trailers is designed for the safe and efficient transportation of high-volume cargo that standard trailers cannot handle. From construction machinery to large industrial modules, we ensure the secure and timely delivery of all types of oversized cargo.
                    </p>
                  </>
                ) : activeServiceId === 'sixty-ft-semi-low-bed-trailer-transport-services' ? (
                  <>
                    <h2 className="text-xl sm:text-2xl font-black text-[#1E3A8A] leading-tight tracking-tight border-b border-zinc-200 pb-3">
                      60 Ft Semi Low Bed Trailer Transport Service
                    </h2>
                    
                    <p className="text-xs sm:text-sm text-[#4A524D] leading-relaxed font-semibold">
                      Balaji Transport offers specialized <span className="text-[#1E3A8A] font-extrabold">60 Ft Semi Low Bed Trailer Transport Services</span> designed to transport oversized machinery, heavy equipment, and large cargo across India. Our fleet of 60 ft semi low bed trailers ensures the safe and efficient movement of large, bulky items that standard trailers cannot accommodate. Whether you're transporting construction equipment or large industrial machines, we provide reliable and timely delivery across the country.
                    </p>
                  </>
                ) : activeServiceId === 'jcb-trailer-transport-services' ? (
                  <>
                    <h2 className="text-xl sm:text-2xl font-black text-[#1E3A8A] leading-tight tracking-tight border-b border-zinc-200 pb-3">
                      JCB Trailer Transport Services
                    </h2>
                    
                    <p className="text-xs sm:text-sm text-[#4A524D] leading-relaxed font-semibold">
                      <span className="text-[#1E3A8A] font-extrabold">Balaji Transport Company</span> specializes in <span className="text-[#1E3A8A] font-extrabold">JCB Trailer Transport Services</span>, offering reliable, efficient, and highly secure transportation of JCB machinery, backhoe loaders, excavators, road rollers, and heavy-duty building equipment across India. Our trailer fleet is configured with heavy mechanical load-bearing platforms and specialized lowbed setups to manage rapid mobilization and safe transit of essential construction earthmovers.
                    </p>

                    <div className="space-y-3 pt-2">
                      <p className="text-xs sm:text-sm text-[#1E3A8A] font-black uppercase tracking-wide">
                        Our JCB Trailer Capacity & Logistics Offerings Include :-
                      </p>
                      <ul className="list-disc pl-5 text-xs sm:text-sm text-[#4A524D] font-bold space-y-2">
                        <li>We provide mechanical ramp low flatbed trailers ranging from <span className="font-extrabold text-[#1E3A8A]">20 feet to 32 feet</span>, tailored specifically to fit varying shapes of construction loaders and earthmoving vehicles safely.</li>
                        <li>High structural steel alignment accommodating payload raw weight limits of <span className="font-extrabold text-[#1E3A8A]">7 to 18 Tons</span>, ensuring dependable long-haul machinery carriage.</li>
                      </ul>
                    </div>
                  </>
                ) : activeServiceId === 'trailer-services-and-logistics-services' ? (
                  <>
                    <h2 className="text-xl sm:text-2xl font-black text-[#1E3A8A] leading-tight tracking-tight border-b border-zinc-200 pb-3">
                      Trailer Services Logistics - Delhi NCR
                    </h2>
                    
                    <p className="text-xs sm:text-sm text-[#4A524D] leading-relaxed font-semibold">
                      <span className="text-[#1E3A8A] font-extrabold">Balaji Transport Company</span> offers professional <span className="text-[#1E3A8A] font-extrabold">Trailer Services Logistics</span> across Delhi NCR for the transportation of oversized cargo, heavy machinery, and industrial equipment. Whether you&apos;re moving construction equipment, large modules, or machinery, our specialized fleet of trailers ensures secure and timely delivery. We cater to businesses across various industries, providing customized logistics solutions for all your transportation needs.
                    </p>
                  </>
                ) : activeServiceId === 'crane-transportation-services' ? (
                  <>
                    <h2 className="text-xl sm:text-2xl font-black text-[#1E3A8A] leading-tight tracking-tight border-b border-zinc-200 pb-3">
                      Crane Transportation Services
                    </h2>
                    
                    <p className="text-xs sm:text-sm text-[#4A524D] leading-relaxed font-semibold">
                      <span className="text-[#1E3A8A] font-extrabold">Balaji Transport Company</span> specializes in <span className="text-[#1E3A8A] font-extrabold">Crane Transportation Services</span> that ensure the safe and efficient movement of cranes and other heavy equipment across India. Whether you&apos;re relocating a construction crane or transporting a specialized lifting device, we have the experience, equipment, and expertise to handle the job safely and efficiently. Our dedicated team provides a range of logistics solutions, from loading to final delivery.
                    </p>
                  </>
                ) : activeServiceId === 'heavy-load-transportation-service' ? (
                  <>
                    <h2 className="text-xl sm:text-2xl font-black text-[#1E3A8A] leading-tight tracking-tight border-b border-zinc-200 pb-3">
                      Heavy Load Transportation Service
                    </h2>
                    
                    <p className="text-xs sm:text-sm text-[#4A524D] leading-relaxed font-semibold">
                      Balaji Transport provides professional <span className="text-[#1E3A8A] font-extrabold">Heavy Load Transportation Services</span> for businesses across India. With our specialized fleet of transport vehicles and experienced logistics team, we ensure the safe, efficient, and compliant movement of heavy machinery, large equipment, and over-dimensional cargo (ODC) across cities, industrial zones, and remote project sites.
                    </p>
                  </>
                ) : ['heavy-truck-transportation-services', 'truck-transportation-services', 'open-truck-transportation-service'].includes(activeServiceId) ? (
                  <>
                    <h2 className="text-xl sm:text-2xl font-black text-[#1E3A8A] leading-tight tracking-tight border-b border-zinc-200 pb-3">
                      Reliable Open Truck Transport Services Across India
                    </h2>
                    
                    <p className="text-xs sm:text-sm text-[#4A524D] leading-relaxed font-semibold">
                      At Balaji Transport, we provide fast and cost-effective <span className="text-[#1E3A8A] font-extrabold">Open Truck Transportation Services</span> for various industries across India. Our open trucks are ideal for transporting heavy, long, and uneven-sized goods like steel pipes, rods, construction materials, machinery, and bulk cargo.
                    </p>
                  </>
                ) : isContainer ? (
                  <>
                    <h2 className="text-xl sm:text-2xl font-black text-[#1E3A8A] leading-tight tracking-tight border-b border-zinc-200 pb-3">
                      Reliable Container Transport Services
                    </h2>
                    
                    <p className="text-xs sm:text-sm text-[#4A524D] leading-relaxed font-semibold">
                      Balaji Transport provides professional <span className="text-[#1E3A8A] font-extrabold">Container Transport Services</span> for the safe and efficient transportation of various types of goods. We specialize in containerized cargo transport across regions, offering secure, cost-effective solutions for businesses of all sizes. Whether you need to transport goods in standard containers or specialized units, our fleet ensures safe, on-time deliveries.
                    </p>
 
                    <div className="space-y-3 pt-2">
                      <p className="text-xs sm:text-sm text-[#1E3A8A] font-black uppercase tracking-wide">
                        We offer a wide range of container options to meet your logistics needs :-
                      </p>
                      <ul className="list-disc pl-5 text-xs sm:text-sm text-[#4A524D] font-bold space-y-2">
                        <li>14 feet to 32 feet Single Axle Container — Weight capacity up to 10 Ton</li>
                        <li>32 feet Multi Axle Container — Weight capacity up to 18 Ton</li>
                      </ul>
                    </div>
                  </>
                ) : activeServiceId === 'transport-and-logistics-consultancy-services' ? (
                  <>
                    <h2 className="text-xl sm:text-2xl font-black text-[#1E3A8A] leading-tight tracking-tight border-b border-zinc-200 pb-3">
                      Expert Transport &amp; Logistics Consultancy Services
                    </h2>
                    
                    <p className="text-xs sm:text-sm text-[#4A524D] leading-relaxed font-semibold">
                      Balaji Transport offers professional <span className="text-[#1E3A8A] font-extrabold">Transport and Logistics Consultancy Services</span>, helping businesses optimize their supply chains, reduce transportation costs, and streamline logistics operations. Our team of industry experts provides customized solutions for businesses across India, ensuring efficient movement of goods and services, while maximizing cost-effectiveness. Let us take care of custom auditing, fleet optimization, routing, security, and compliance.
                    </p>
                  </>
                ) : (
                  <>
                    <h2 className="text-xl sm:text-2xl font-black text-[#1E3A8A] leading-tight tracking-tight border-b border-zinc-200 pb-3">
                      Fast &amp; Reliable Goods Transportation Across India
                    </h2>
                    
                    <p className="text-xs sm:text-sm text-[#4A524D] leading-relaxed font-semibold">
                      Balaji Transport Company delivers seamless <span className="text-[#1E3A8A] font-extrabold">{activeServiceDisplayName}</span> to meet the logistics needs of businesses across India. From retail items to industrial supplies, we ensure that your goods are handled with care and delivered safely on time. Our team and transport network are built for efficient cargo handling at every step.
                    </p>
                  </>
                )}
              </div>
 
              {/* Truck image container exactly like the screenshot */}
              <div className="w-full rounded-2xl overflow-hidden shadow-sm border border-zinc-250 bg-zinc-100 relative group">
                <img 
                  src={
                    activeServiceId === 'logistics-services-in-ncr' ? ncrLogisticsImg :
                    activeServiceId === 'ltd-transportation-service' ? heavyTrailerImg :
                    activeServiceId === 'nepal-transportation' ? moversTruckImg :
                    activeServiceId === 'cargo-transportation-service' ? containerHighwayImg :
                    activeServiceId === 'full-load-truck-transportation-service' ? fullLoadTruckTransportationImg :
                    activeServiceId === 'jcb-trailer-transport-services' ? jcbTrailerImg :
                    activeServiceId === 'transport-and-logistics-consultancy-services' ? "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1200&h=650" :
                    activeServiceId === 'crane-transportation-services' ? craneTransportationImg :
                    activeServiceId === 'open-truck-transportation-service' ? openTruckImg :
                    activeServiceId === 'truck-transportation-services' ? truckTransportationImg :
                    activeServiceId === 'heavy-truck-transportation-services' ? heavyTrailerImg :
                    activeServiceId === 'odc-transportation-services' ? odcRoadTransportationImg :
                    activeServiceId === 'trailer-services-and-logistics-services' ? heavyTrailerImg :
                    activeServiceId === 'one-hundred-ft-trailer-transport-service' ? oneHundredFtTrailerImg :
                    activeServiceId === 'trailer-transport-services' ? heavyTrailerImg :
                    activeServiceId === 'sixty-ft-semi-low-bed-trailer-transport-services' ? sixtyFtSemiLowBedTrailerImg :
                    activeServiceId === 'low-bed-trailer-transport-service' ? heavyTrailerImg :
                    activeServiceId === 'heavy-load-transportation-service' ? "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&q=80&w=1200&h=650" :
                    activeServiceId === 'tempo-transportation-service' ? tempoTransportationImg :
                    activeServiceId === 'industrial-relocation-service' ? "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=1200&h=650" :
                    activeServiceId === 'factory-shifting-services' ? factoryShiftingImg :
                    isContainer ? "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1200&h=650" : 
                    "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=1200&h=650"
                  }
                  alt={activeServiceDisplayName}
                  className="w-full h-auto max-h-[420px] object-cover transition-transform duration-500 group-hover:scale-101"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (target.src.includes('phlogistics.in')) {
                      if (activeServiceId === 'jcb-trailer-transport-services') {
                        target.src = "https://images.unsplash.com/photo-1579684389782-64d84b5e901a?auto=format&fit=crop&q=80&w=1200&h=650";
                      } else if (activeServiceId === 'one-hundred-ft-trailer-transport-service') {
                        target.src = "https://images.unsplash.com/photo-1621259182978-f09e5e2cd091?auto=format&fit=crop&q=80&w=1200&h=650";
                      } else if (activeServiceId === 'open-truck-transportation-service') {
                        target.src = "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=1200&h=650";
                      } else if (activeServiceId === 'factory-shifting-services') {
                        target.src = "https://images.unsplash.com/photo-1513828583812-747de8f7f185?auto=format&fit=crop&q=80&w=1200&h=650";
                      }
                    }
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />
                <div className={`absolute top-4 left-4 ${themeBgClass} text-white text-[10px] font-extrabold tracking-wider px-3 py-1 rounded-lg shadow-sm`}>
                  ★ Active Fleet Operations
                </div>
              </div>

              {/* "Where it is green make it orange" theme applied to LTD and NCR fully */}
              <div className="bg-white border border-zinc-200/85 p-6 sm:p-8 rounded-3xl space-y-6 shadow-2xs">
                <h3 className="text-lg sm:text-xl font-black text-[#1E3A8A] leading-tight tracking-tight border-b border-zinc-100 pb-3">
                  {activeServiceId === 'crane-transportation-services' ? "Key Features of Our Crane Transportation Services" : activeServiceId === 'trailer-services-and-logistics-services' ? "Key Features of Our Trailer Services Logistics" : activeServiceId === 'logistics-services-in-ncr' ? "Why Choose Our Logistics Services in NCR?" : activeServiceId === 'ltd-transportation-service' ? "Why Choose Our LTD Transportation Services?" : activeServiceId === 'nepal-transportation' ? "Why Choose Our Nepal Transport Solutions?" : activeServiceId === 'cargo-transportation-service' ? "Why Choose Our Cargo Transportation Services?" : activeServiceId === 'industrial-relocation-service' ? "Key Features of Our Industrial Relocation Services" : activeServiceId === 'factory-shifting-services' ? "Key Features of Our Factory Shifting Services" : activeServiceId === 'tempo-transportation-service' ? "Key Features of Our Tampo Transport Services" : activeServiceId === 'full-load-truck-transportation-service' ? "Key Benefits of Our FTL Services" : activeServiceId === 'odc-transportation-services' ? "Advantages of ODC Transportation" : activeServiceId === 'jcb-trailer-transport-services' ? "Key Features of Our JCB Trailer Transport Services" : activeServiceId === 'one-hundred-ft-trailer-transport-service' ? "Key Features of Our 100 Ft Trailer Transport Service" : activeServiceId === 'sixty-ft-semi-low-bed-trailer-transport-services' ? "Key Features of Our 60 Ft Semi Low Bed Trailer Transport Service" : activeServiceId === 'heavy-load-transportation-service' ? "Why Choose Our Heavy Load Transport Solutions" : activeServiceId === 'transport-and-logistics-consultancy-services' ? "Why Choose Our Consultancy Services?" : activeServiceId === 'heavy-truck-transportation-services' ? "Why Choose Our Heavy Truck Transport Solutions" : ['truck-transportation-services', 'open-truck-transportation-service'].includes(activeServiceId) ? "Features of Our Open Truck Services" : isContainer ? "Why Choose Our Container Transport Services?" : `What Makes Our ${activeServiceDisplayName} Stand Out?`}
                </h3>

                <div className="space-y-5">
                  {activeServiceId === 'logistics-services-in-ncr' ? (
                    <>
                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Fast &amp; Reliable Delivery</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            With our extensive network in NCR, we offer fast and reliable delivery services to ensure your goods reach their destination on time.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Comprehensive Supply Chain Solutions</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            Our logistics solutions cover everything from transportation to warehousing, inventory management, and order fulfillment.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Custom-Tailored Services</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            We provide customized logistics services based on your specific needs, whether it&apos;s heavy cargo, e-commerce deliveries, or corporate relocation.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">State-of-the-Art Technology</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            Our logistics operations are powered by advanced tracking systems and real-time monitoring, providing you with complete visibility of your shipments.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Competitive Pricing</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            Our logistics services offer the perfect balance of quality and cost-efficiency, ensuring you get the best value for your logistics investments.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Expert Team</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            Our team of logistics experts is well-versed in the challenges of the NCR market, offering solutions that align with local infrastructure and regulations.
                          </p>
                        </div>
                      </div>
                    </>
                  ) : activeServiceId === 'ltd-transportation-service' ? (
                    <>
                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Over-Dimensional Cargo Expertise</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            We specialize in transporting oversized and heavy cargo, with a fleet of specialized trailers and equipment.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">End-to-End Transportation Management</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            From loading and route planning to delivery, we manage every aspect of your transport project.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Nationwide Coverage</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            We offer extensive transportation services throughout India, delivering cargo safely and on time across cities and remote locations.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Compliant and Safe Transportation</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            Our services comply with all transportation regulations, ensuring the safety and protection of your goods throughout the journey.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Dedicated Support</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            Our expert team provides support at every step, offering real-time tracking and handling any challenges that arise during the transport.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Industries Served</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            We serve a variety of industries, including construction, manufacturing, mining, and more, offering solutions for transporting large machinery, equipment, and other heavy loads.
                          </p>
                        </div>
                      </div>
                    </>
                  ) : activeServiceId === 'nepal-transportation' ? (
                    <>
                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Cross-Border Logistics Expertise</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            We handle documentation, permits, and customs clearance required for transporting goods between India and Nepal.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Safe &amp; Timely Delivery</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            With a well-coordinated logistics team, we ensure your cargo reaches Nepal or India on schedule without damage or delays.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Door-to-Door Services</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            We provide end-to-end transportation including loading, unloading, and last-mile delivery in both countries.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">GPS-Tracked Vehicles</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            Stay updated with real-time tracking of your shipment during the entire transportation process.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Variety of Cargo</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            We transport machinery, textiles, electronics, raw materials, food items, and more between India and Nepal.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Customizable Solutions</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            Whether it's a one-time shipment or regular logistic need, we offer flexible transport solutions tailored to your business.
                          </p>
                        </div>
                      </div>
                    </>
                  ) : activeServiceId === 'cargo-transportation-service' ? (
                    <>
                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Nationwide Delivery Network</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            We provide cargo transport across all major cities and remote towns, ensuring coverage wherever your cargo needs to go.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Customized Logistics Solutions</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            From palletized freight to loose cargo, we offer services tailored to suit your type of shipment and delivery timeline.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Well-Maintained Fleet</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            Our range of cargo vehicles includes container trucks, tempos, trailers, and more — maintained to ensure reliability.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Real-Time Tracking</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            Stay updated with the latest movement status of your cargo via GPS-enabled tracking systems.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-[11px] sm:text-sm font-extrabold text-[#1E3A8A]">Secure Transport</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            We handle goods with precision and care, using protective packaging and secure loading techniques to avoid any transit damage.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Experienced Professionals</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            Our logistics experts manage everything from route planning to last-mile delivery, ensuring smooth cargo movement.
                          </p>
                        </div>
                      </div>
                    </>
                  ) : activeServiceId === 'industrial-relocation-service' ? (
                    <>
                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">End-to-End Relocation</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            Our team handles every aspect of the relocation process, from initial planning, disassembly of machinery and equipment, transportation, and reassembly at the new location.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Expert Handling of Heavy Machinery</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            We have specialized equipment and expertise to transport and install large and heavy machinery. We ensure that all equipment is safely moved without damage.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Minimized Downtime</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            We understand the importance of reducing production downtime during relocation. Our team works efficiently to ensure your business operations are back up and running with minimal disruption.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Customized Relocation Plans</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            Each relocation project is unique. We create customized plans tailored to your specific needs, whether it's a small relocation or the transfer of an entire factory setup.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Comprehensive Permits &amp; Approvals</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            We take care of all the necessary permits, approvals, and regulatory requirements needed for transporting industrial goods, ensuring compliance with all local laws and regulations.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Nationwide Coverage</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            Our industrial relocation services are available across India, ensuring that no matter where you're located, we can help you relocate your industrial assets safely and efficiently.
                          </p>
                        </div>
                      </div>
                    </>
                  ) : activeServiceId === 'factory-shifting-services' ? (
                    <>
                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Comprehensive Relocation Plan</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            Our team prepares a detailed relocation plan that outlines every step of the factory shifting process. From packing and loading to transportation and unloading, we handle everything for you.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Specialized Equipment Handling</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            Factory shifting often involves the transportation of heavy machinery and equipment. We are equipped with specialized tools and machinery for the safe handling of large and sensitive equipment.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Disassembly &amp; Reassembly</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            We provide disassembly and reassembly services for complex machinery and factory setups. Our technicians ensure that each piece of equipment is carefully dismantled and properly reinstalled in the new location.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Efficient Loading &amp; Unloading</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            We use advanced loading and unloading techniques to ensure that your machinery and equipment are moved without any damage. Our team is experienced in handling all types of heavy equipment.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Minimized Downtime</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            We understand that factory downtime can result in significant losses. Our team works quickly and efficiently to ensure that the relocation process is completed with minimal disruption to your operations.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Nationwide Coverage</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            Whether you are shifting within the same city or across state lines, we provide factory shifting services all over India. No matter the distance, we ensure a smooth transition to your new facility.
                          </p>
                        </div>
                      </div>
                    </>
                  ) : isContainer ? (
                    <>
                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Wide Range of Container Options</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            We provide different types of containers, including standard open-top containers, and high-capacity options based on your cargo needs.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Safe &amp; Secure Transport</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            We ensure the highest safety standards by using secure fastening and tracking methods to protect your goods during transit, reducing the risk of damage or loss.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Timely Delivery</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            We pride ourselves on timely deliveries, adhering to schedules to ensure your goods reach their destination on time, every time.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Customizable Solutions</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            We tailor our container transport services based on the type and volume of cargo, offering the most efficient and cost-effective solutions.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Experienced Team</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            Our experienced logistics team understands the complexities of containerized transport, handling all the details of the journey to ensure smooth operations from start to finish.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Pan-India Coverage</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            We provide container transport services across India, ensuring that whether you&apos;re shipping from Mumbai, Delhi, Kolkata, or Chennai, your cargo is in safe hands.
                          </p>
                        </div>
                      </div>
                    </>
                  ) : activeServiceId === 'tempo-transportation-service' ? (
                    <>
                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Fleet Size Options</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            We can provide 14 feet to 22 feet tampo vehicles, suitable for transporting a variety of commercial cargo, industrial goods, and business consignments.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Weight Capacity</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            Our Tampo vehicles come with a weight capacity of up to 10 tons, making them ideal for medium-weight loads requiring efficient and dependable transport solutions.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Efficient City and Regional Deliveries</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            Our Tampo transport services are perfect for quick city movements, intra-city distribution, and regional deliveries.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Experienced Operations Team</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            We manage route planning, cargo loading, and timely scheduling to ensure hassle-free and reliable deliveries.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Flexible &amp; Customizable Service</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            Our Tampo transport solutions can be tailored to meet the specific requirements of your cargo type, schedule, and delivery locations.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Nationwide Network</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            Balaji Transport operates a reliable and wide logistics network to deliver across cities and towns, ensuring your business operations stay seamless.
                          </p>
                        </div>
                      </div>
                    </>
                  ) : activeServiceId === 'full-load-truck-transportation-service' ? (
                    <>
                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Dedicated Truck Space</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            Our Full Truck Loading service ensures your shipment has exclusive use of the truck, eliminating delays caused by multiple cargo drops.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Time-Efficient Deliveries</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            With FTL services, your cargo travels directly to the destination without unnecessary stops, ensuring faster transit times and delivery schedules.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Cost-Effective for Bulk Shipments</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            When you have enough cargo to fill an entire truck, FTL is the most cost-effective option, as you're only paying for the truck space used by your goods.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Highly Reliable</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            We provide a fleet of well-maintained trucks and experienced drivers to ensure timely, safe, and reliable transport for your cargo.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Pan-India Coverage</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            Our FTL services operate nationwide, from Delhi NCR to Mumbai, Kolkata, Bangalore, Hyderabad, Chennai, and other major cities, as well as remote areas.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Ideal for Various Industries</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            Our FTL service is perfect for a wide range of industries, including construction, manufacturing, automotive, retail, and FMCG sectors. We transport everything from heavy machinery to raw materials, goods, and industrial equipment.
                          </p>
                        </div>
                      </div>
                    </>
                  ) : activeServiceId === 'odc-transportation-services' ? (
                    <>
                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Specialized Equipment</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            Our ODC transportation services use specialized vehicles such as flatbeds, low-bed trailers, and multi-axle trucks to handle large and heavy loads. These vehicles are designed to accommodate oversized cargo, ensuring secure and efficient transport without compromising on safety.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Expert Handling</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            Our team is trained to manage the complexities of transporting over-dimensional cargo. From loading and unloading to securing the goods, we ensure proper handling and compliance with legal and safety requirements throughout the journey.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Customized Routing</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            Since over-dimensional cargo requires specific routes, our logistics experts plan and optimize the best routes to avoid obstacles such as bridges with low clearance or narrow roads. This ensures timely and safe delivery without any interruptions.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Timely Delivery</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            Despite the complexities involved in transporting oversized cargo, our services are designed to ensure fast and on-time delivery. We offer efficient scheduling to ensure that your cargo reaches its destination without unnecessary delays.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Nationwide Coverage</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            Our ODC services are available across a wide network of cities and states in India. Whether you&apos;re transporting large machinery, industrial equipment, or oversized structural components, we have the capability to handle shipments anywhere across the country.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Ideal for Industries</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            ODC transportation is ideal for industries such as construction, infrastructure, heavy manufacturing, and energy. Our services cater to companies needing to transport heavy machinery, oversized parts, or large-scale equipment for projects across various sectors.
                          </p>
                        </div>
                      </div>
                    </>
                  ) : activeServiceId === 'one-hundred-ft-trailer-transport-service' ? (
                    <>
                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Heavy-Duty Cargo Transport</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            Our 100 Ft trailers are designed to carry large and heavy loads such as construction equipment, cranes, generators, and other oversized machinery. These trailers are equipped with robust structures to handle the weight and dimensions of industrial goods.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Customized Route Planning</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            Each transportation project is unique. Our team conducts detailed feasibility studies and customized route planning to ensure that your cargo reaches its destination safely. We also handle all necessary permits and approvals to comply with local regulations.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Escort and Pilot Services</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            For large or sensitive cargo, we provide escort and pilot services. Our experts accompany the shipment to ensure smooth transit, handling any obstacles or challenges along the route to minimize delays and risks.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Secure Loading & Unloading</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            We use state-of-the-art loading and unloading equipment to ensure that your cargo is safely handled at both ends of the journey. Our experienced team ensures that each piece of equipment is properly secured during transport to prevent any damage.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Nationwide Coverage</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            While we are based in Delhi, our 100 Ft Trailer Transport Service offers coverage across India. We deliver to all major cities and even remote industrial zones, ensuring that your oversized cargo reaches its destination without any hassle.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Industries We Serve</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            Our 100 Ft trailer services are used by industries that require large-scale transportation solutions, including construction, energy, mining, and manufacturing sectors. Whether you need to transport heavy machinery or industrial modules, we have the equipment and expertise to handle your requirements.
                          </p>
                        </div>
                      </div>
                    </>
                  ) : activeServiceId === 'sixty-ft-semi-low-bed-trailer-transport-services' ? (
                    <>
                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Heavy-Duty Cargo Transport</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            Our 60 Ft semi low bed trailers are specifically built to carry large and heavy loads such as industrial machinery, construction equipment, and oversized modules. These trailers feature strong structural support for heavy and oversized cargo.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Tailored Route Planning</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            Each shipment requires a personalized route plan to ensure that it reaches its destination safely. Our team conducts thorough feasibility studies and custom route planning while managing permits and compliance with local regulations.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Escort and Pilot Services</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            For large or sensitive shipments, we offer escort and pilot vehicle services. Our team ensures a smooth and safe transit, handling any road or traffic obstacles that might arise along the way.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Safe Loading and Unloading</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            We use state-of-the-art equipment to load and unload cargo. Our experienced team ensures proper securing of goods, minimizing the risk of damage during transport.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Nationwide Reach</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            Based in Delhi, our 60 Ft Semi Low Bed Trailer Transport Service provides comprehensive coverage across India, delivering to major cities and even remote industrial areas.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Industries Served</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            Our services are utilized by a range of industries such as construction, mining, manufacturing, and energy. Whether transporting large machinery or critical industrial equipment, we have the capability to manage your needs.
                          </p>
                        </div>
                      </div>
                    </>
                  ) : activeServiceId === 'heavy-load-transportation-service' ? (
                    <>
                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Specialized Fleet for Heavy Cargo</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            Our vehicles are built to carry extremely heavy and large machinery such as turbines, crushers, generators, transformers, and other industrial assets. We utilize low-bed, hydraulic axle trailers, and extendable trucks to accommodate a wide variety of heavy loads.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Expert Handling of ODC (Over-Dimensional Cargo)</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            Transporting ODC requires precision and care. Our logistics experts conduct route surveys, manage permits, and ensure compliance with state transport laws—making us one of the most reliable ODC transport providers in India.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Customized Route Planning &amp; Execution</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            Every heavy load job begins with a detailed assessment of road conditions, load dimensions, height clearances, and possible constraints. We optimize transportation routes for safety, speed, and minimal disruption.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Emphasis on Load Safety &amp; Compliance</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            We use heavy-duty lashing chains, hydraulic jacks, and advanced securing tools to safeguard cargo during transit. Our team also complies with industrial safety standards to ensure damage-free delivery.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">India-Wide Service Reach</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            Whether you need transportation within Delhi, across NCR cities, or to remote locations throughout India, our pan-India network ensures timely execution with consistent communication and GPS-tracked movement.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Industries We Serve</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            From manufacturing and mining to construction, oil &amp; gas, power, and infrastructure development, our heavy load transport service supports diverse industries with tailored logistic strategies and execution plans.
                          </p>
                        </div>
                      </div>
                    </>
                  ) : ['heavy-truck-transportation-services', 'truck-transportation-services', 'open-truck-transportation-service'].includes(activeServiceId) ? (
                    <>
                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Diverse Fleet</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            We offer a wide range of open-body trucks including 14 ft, 17 ft, 19 ft, 22 ft, 24 ft, 32 ft single axle and multi-axle trucks to suit your cargo volume and dimensions.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Heavy &amp; Oversized Cargo</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            Best suited for goods that don't require containerized protection—like steel bars, construction items, wooden logs, cement bags, and machinery parts.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Door-to-Door Delivery</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            We ensure smooth and secure pickup and delivery from your site to the final destination, with reliable route planning.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Real-Time Tracking</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            All trucks are GPS-enabled, so you can get live updates on your shipment location and ETA at any point.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Pan India Coverage</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            Our open truck transportation services operate from Delhi NCR to Mumbai, Bangalore, Hyderabad, Gujarat, Punjab, Kolkata, and remote areas across India.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Experienced Drivers</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            Our drivers are trained in handling sensitive and heavy cargo, ensuring safe driving and timely delivery without compromise.
                          </p>
                        </div>
                      </div>
                    </>
                  ) : activeServiceId === 'jcb-trailer-transport-services' ? (
                    <>
                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Heavy Equipment Transport Specialist</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            We excel in safe, scratch-free, and secure flatbed transportation of multi-ton JCB machinery, backhoe loaders, soil compactors, and track excavators.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Automated Mechanical Loading Ramps</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            Our trailers come fitted with heavy mechanical loading ramps and gentle incline angles, allowing your wheeled or tracked machinery to crawl onto the bed with maximum safety.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Heavy-Duty Metallurgical Anchors</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            We secure your machines using Grade-100 metallurgical steel chains, load binders, and heavy lashing turnbuckles, preventing shifting or vertical movement on national highways.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Hill &amp; Expressway Vetted Pilots</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            Our specialized flatbed pilots are fully vetted, background checked, and certified for transporting dynamic, high-clearance earth movers under rigorous site constraints.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Pan-India Feasibility &amp; Permits</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            Balaji Transport Company handles complete route feasibility checking, ODC clearance certificates, and state borders transit paperwork to save your construction schedules from delays.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Serving Builders &amp; Engineering Sectors</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            Our JCB trailer lines proudly serve metro contractors, power line project builders, mining concessionaires, and general civil engineering companies across India.
                          </p>
                        </div>
                      </div>
                    </>
                  ) : activeServiceId === 'trailer-services-and-logistics-services' ? (
                    <>
                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Heavy-Duty Transport</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            Our fleet includes trailers capable of handling large, heavy, and bulky items, such as construction machinery, cranes, generators, and other industrial goods. We ensure that your cargo is transported securely without delays.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Customized Route Planning</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            Each shipment is unique. Our team conducts feasibility studies and customized route planning to ensure your cargo reaches its destination safely while avoiding obstacles such as narrow streets and low bridges in the Delhi NCR region.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Efficient Loading &amp; Unloading</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            We use advanced equipment for safe loading and unloading of cargo at both ends of the journey. Our experienced team ensures all cargo is secured and protected during transport to avoid damage.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">24/7 Support</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            We offer around-the-clock support to monitor your shipment and address any concerns. Our team is ready to assist with any challenges during transit to ensure a smooth delivery process.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Local Expertise</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            As a local logistics provider in the Delhi NCR region, we have the expertise to navigate through the area&apos;s complex road network, ensuring efficient delivery and compliance with local regulations.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Industries We Serve</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            Our Trailer Services Logistics cater to various industries, including construction, manufacturing, energy, and mining. Whether you are transporting heavy machinery or industrial equipment, we have the fleet and expertise to meet your needs.
                          </p>
                        </div>
                      </div>
                    </>
                  ) : activeServiceId === 'crane-transportation-services' ? (
                    <>
                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Specialized Equipment</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            We use purpose-built low-bed trailers, cranes, and other specialized equipment to transport heavy-duty cranes and machinery safely. Our fleet is equipped to handle various types of cranes, ensuring their safe transport from one site to another.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Experienced Personnel</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            Our team consists of highly trained professionals with extensive experience in crane transportation. We handle all aspects of the move, including route planning, loading, unloading, and securing the crane for transport.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Custom Solutions</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            Every crane transportation project is unique. We offer customized solutions tailored to your needs, including route surveys, permits, and escort vehicles to ensure smooth and timely deliveries.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Nationwide Coverage</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            We provide crane transportation services across India, ensuring safe delivery to all major cities, construction sites, and industrial zones. No matter where your crane needs to be delivered, we have you covered.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Safety &amp; Compliance</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            At Balaji Transport Company, safety is our top priority. We ensure that all safety standards are met, and that your crane is transported in compliance with local regulations and industry standards. We use the best practices to prevent any damage to the equipment.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Industries We Serve</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            Our crane transportation services are ideal for industries including construction, infrastructure, mining, and oil &amp; gas. We help businesses move large cranes and heavy lifting equipment efficiently and safely to various job sites.
                          </p>
                        </div>
                      </div>
                    </>
                  ) : activeServiceId === 'transport-and-logistics-consultancy-services' ? (
                    <>
                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Supply Chain Optimization</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            Our consultants help identify inefficiencies within your supply chain and implement cost-saving solutions, including better route planning, inventory management, and logistics strategy development.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Cost Reduction Analytics</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            We analyze your current transportation and logistics costs, and provide actionable recommendations to reduce overheads, streamline operations, and improve profit margins.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Bespoke Logistics Solutions</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            We offer custom-tailored consultancy services designed specifically for your industry. Whether you're in manufacturing, retail, or e-commerce, we formulate practical, highly optimized logistics systems.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">End-to-End Operational Support</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            From the initial route feasibility reviews to physical carrier fleet placement and GPS setups, we assist every step of your transport execution securely.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Technology &amp; ERP Integration</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            We assist your enterprise in integrating advanced route optimization software, dispatch dashboards, and modern tracking tools to elevate delivery transparency.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Regulatory &amp; GST Compliance</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5 font-sans">
                            Ensure all state permits, e-Way bills, transport filings, and interstate logistics laws are perfectly satisfied to maintain swift, penalty-free freight transit.
                          </p>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Pan-India Reach</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            Whether you&apos;re shipping within a metro city or to a remote industrial town, we cover every corner of India with ease.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Multiple Vehicle Options</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            We offer a fleet of tempos, trucks, containers, and trailers to transport any kind of goods safely and efficiently.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Industrial &amp; Commercial Support</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            We handle cargo for a wide range of sectors like retail, pharma, manufacturing, and FMCG.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Timely Delivery</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            With advanced logistics planning, we ensure goods reach the destination on time, every time.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start pb-4 border-b border-zinc-100">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Affordable Solutions</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            Cost-effective packages tailored to suit your cargo size, route, and frequency.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start">
                        <div className={`w-7 h-7 rounded-full ${checkBgClass} flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs`}>✓</div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">Customer Support</h4>
                          <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold leading-relaxed mt-0.5">
                            Our support team is always available to assist with scheduling, tracking, and updates.
                          </p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>

            </div>

            {/* RIGHT COLUMN: Sidebar Form and Touch Details */}
            <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-8">
              
              {/* Card 1: SEND US YOUR INQUIRY */}
              <div className={`bg-white rounded-3xl shadow-md border-t-4 ${themeBorderClass} border-x border-b border-zinc-200 overflow-hidden`}>
                <div className={`p-5 bg-gradient-to-b ${themeGradientFromClass} to-transparent border-b border-zinc-100 text-center`}>
                  <h3 className="text-base sm:text-lg font-black text-[#1E3A8A] tracking-tight uppercase">
                    Send Us Your Inquiry
                  </h3>
                </div>

                {inquirySubmitted ? (
                  <div className="p-8 text-center space-y-4 font-sans">
                    <div className="w-16 h-16 bg-orange-100 text-[#F97316] rounded-full flex items-center justify-center mx-auto">
                      <Check className="w-8 h-8" />
                    </div>
                    <h4 className="text-sm font-extrabold text-[#1E3A8A]">Inquiry Dispatched!</h4>
                    <p className="text-xs text-zinc-500 leading-relaxed">
                      Thank you for contacting Balaji Transport Company. A representative is preparing your route quotation right now.
                    </p>
                    <div className="bg-zinc-50 border border-zinc-200 p-3 rounded-xl">
                      <span className="text-[9px] text-zinc-400 uppercase font-black tracking-wider block">Booking Reference ID</span>
                      <span className={`text-xs font-black ${themeTextClass} tracking-wider font-mono`}>{bookingId}</span>
                    </div>
                    <button 
                      onClick={() => {
                        setInquirySubmitted(false);
                        setInquiryForm({
                          fullName: '',
                          email: '',
                          phone: '',
                          loadingPoint: '',
                          deliveryAt: '',
                          goodList: '',
                          message: ''
                        });
                      }}
                      className={`w-full ${themeBgClass} text-white py-2.5 rounded-xl text-xs font-extrabold ${themeBgHoverClass} transition-all cursor-pointer`}
                    >
                      Log Another Reservation
                    </button>
                  </div>
                ) : (
                  <form onSubmit={submitInquiry} className="p-5 space-y-3.5">
                    
                    {/* Full Name */}
                    <div>
                      <input 
                        type="text"
                        placeholder="Full Name"
                        value={inquiryForm.fullName}
                        onChange={(e) => setInquiryForm({...inquiryForm, fullName: e.target.value})}
                        className={`w-full bg-white border px-4 py-3 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[#F97316] ${
                          inquiryErrors.fullName ? 'border-red-500 focus:ring-red-500' : 'border-zinc-200'
                        }`}
                      />
                      {inquiryErrors.fullName && <p className="text-[10px] text-red-500 font-bold mt-1">{inquiryErrors.fullName}</p>}
                    </div>

                    {/* Email Address */}
                    <div>
                      <input 
                        type="email"
                        placeholder="Email Address"
                        value={inquiryForm.email}
                        onChange={(e) => setInquiryForm({...inquiryForm, email: e.target.value})}
                        className="w-full bg-white border border-zinc-200 px-4 py-3 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[#F97316]"
                      />
                    </div>

                    {/* Phone Number */}
                    <div>
                      <input 
                        type="tel"
                        placeholder="Phone Number"
                        value={inquiryForm.phone}
                        onChange={(e) => setInquiryForm({...inquiryForm, phone: e.target.value})}
                        className={`w-full bg-white border px-4 py-3 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[#F97316] ${
                          inquiryErrors.phone ? 'border-red-500 focus:ring-red-500' : 'border-zinc-200'
                        }`}
                      />
                      {inquiryErrors.phone && <p className="text-[10px] text-red-500 font-bold mt-1">{inquiryErrors.phone}</p>}
                    </div>

                    {/* Loading Point */}
                    <div>
                      <input 
                        type="text"
                        placeholder="Loading Point :-"
                        value={inquiryForm.loadingPoint}
                        onChange={(e) => setInquiryForm({...inquiryForm, loadingPoint: e.target.value})}
                        className={`w-full bg-white border px-4 py-3 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[#F97316] ${
                          inquiryErrors.loadingPoint ? 'border-red-500 focus:ring-red-500' : 'border-zinc-200'
                        }`}
                      />
                      {inquiryErrors.loadingPoint && <p className="text-[10px] text-red-500 font-bold mt-1">{inquiryErrors.loadingPoint}</p>}
                    </div>

                    {/* Delivery At */}
                    <div>
                      <input 
                        type="text"
                        placeholder="Delivery At :-"
                        value={inquiryForm.deliveryAt}
                        onChange={(e) => setInquiryForm({...inquiryForm, deliveryAt: e.target.value})}
                        className={`w-full bg-white border px-4 py-3 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[#F97316] ${
                          inquiryErrors.deliveryAt ? 'border-red-500 focus:ring-red-500' : 'border-zinc-200'
                        }`}
                      />
                      {inquiryErrors.deliveryAt && <p className="text-[10px] text-red-500 font-bold mt-1">{inquiryErrors.deliveryAt}</p>}
                    </div>

                    {/* Good List */}
                    <div>
                      <input 
                        type="text"
                        placeholder="Good List :-"
                        value={inquiryForm.goodList}
                        onChange={(e) => setInquiryForm({...inquiryForm, goodList: e.target.value})}
                        className="w-full bg-white border border-zinc-200 px-4 py-3 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[#F97316]"
                      />
                    </div>

                    {/* Message Box */}
                    <div>
                      <textarea 
                        placeholder="Write your message here..."
                        rows={4}
                        value={inquiryForm.message}
                        onChange={(e) => setInquiryForm({...inquiryForm, message: e.target.value})}
                        className="w-full bg-white border border-zinc-200 px-4 py-3 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[#F97316]"
                      ></textarea>
                    </div>

                    <button 
                      type="submit"
                      className={`w-full ${themeBgClass} ${themeBgHoverClass} text-white font-extrabold py-3 rounded-xl text-xs transition-all cursor-pointer flex items-center justify-center gap-2 uppercase tracking-wider`}
                    >
                      <span>Send Message</span>
                      <ArrowUp className="w-4 h-4" />
                    </button>

                  </form>
                )}
              </div>

              {/* Card 2: GET IN TOUCH */}
              <div className="bg-[#0B1530] text-white p-6 rounded-3xl text-center shadow-lg space-y-4 border border-white/5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-2xl pointer-events-none group-hover:scale-120 transition-all duration-300" />
                
                <h3 className={`text-[10px] uppercase font-black ${themeTextClass} tracking-widest leading-none`}>
                  GET IN TOUCH
                </h3>
                <p className="text-xs font-extrabold text-zinc-100 tracking-tight leading-snug font-sans">
                  For {activeServiceDisplayName}
                </p>

                {/* Pulsing Circle with Call icon */}
                <div className="py-1.5 font-sans">
                  <a 
                    href="tel:+919355548597"
                    className={`w-14 h-14 ${themeBgClass} text-white rounded-full flex items-center justify-center mx-auto hover:scale-105 active:scale-95 transition-transform duration-150 shadow-md`}
                  >
                    <Phone className="w-6 h-6 text-white" />
                  </a>
                </div>

                <div className="space-y-1">
                  <span className="text-[9px] text-zinc-400 block font-bold uppercase tracking-wide font-sans">Authorized Booking Support</span>
                  <a 
                    href="tel:+919355548597" 
                    className={`text-base font-black ${themeTextClass} hover:underline block leading-none`}
                  >
                    +91 93555 48597
                  </a>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* 3. NEED ANY HELP? CONTACT US BOTTOM RIBBON */}
        <div className="bg-[#F8FAFC] pb-12 px-4">
          <div className="max-w-7xl mx-auto">
            <div className={`text-white rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6 ${themeBgClass}`}>
              
              <div className="space-y-1 z-10 font-sans">
                <h3 className="text-xl sm:text-2xl font-black tracking-tight leading-none uppercase">
                  Need any help?
                </h3>
                <p className={`text-base sm:text-lg font-black tracking-tight uppercase underline ${themeSubTextClass}`}>
                  contact us!
                </p>
              </div>

              {/* Need help text and hotline clickable */}
              <div className="flex items-center gap-4.5 z-10 shrink-0 font-sans">
                <a 
                  href="tel:+919355548597"
                  className={`w-12 h-12 bg-white text-zinc-800 rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-transform shadow-md`}
                >
                  <Phone className={`w-5.5 h-5.5 ${themeTextClass} fill-current`} />
                </a>
                <div className="space-y-0.5 animate-pulse">
                  <span className="text-[9px] uppercase font-bold text-[#F8FAFC] block tracking-wider leading-none">
                    Hotline Support Available
                  </span>
                  <a 
                    href="tel:+919355548597" 
                    className="text-sm sm:text-base font-black hover:underline block"
                  >
                    +91 93555 48597
                  </a>
                </div>
              </div>

            </div>
          </div>
        </div>

      </section>
    );
  }

  return (
    <section id="services-section" className="bg-[#F8FAFC] py-20 border-b border-zinc-200/50 text-[#1E3A8A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Modern Top Header containing Title, Subtitle, and Layout Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-250 pb-8">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs uppercase font-extrabold tracking-widest text-[#F97316] block">
              OUR LOGISTICS AND TRANSPORT LANES
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-[#1E3A8A] to-[#F97316] bg-clip-text text-transparent tracking-tight">
              Genuine Service Offerings
            </h2>
            <p className="text-xs sm:text-sm text-zinc-500 font-medium">
              We provide {liveServicesList.length} specialized logistics and transport services under one roof. Review our complete catalog via our interactive portal or view them as an easy-to-read list.
            </p>
          </div>

          {/* Clean Segmented Tab Switcher */}
          <div className="bg-zinc-100 p-1 rounded-xl flex items-center shrink-0 border border-zinc-200">
            <button 
              onClick={() => setActiveTab('directory')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-150 cursor-pointer ${
                activeTab === 'directory' 
                  ? 'bg-white text-[#1E3A8A] shadow-xs' 
                  : 'text-zinc-500 hover:text-zinc-800'
              }`}
            >
              <LayoutList className="w-4 h-4" />
              <span>Interactive Portals</span>
            </button>
            <button 
              onClick={() => setActiveTab('grid')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-150 cursor-pointer ${
                activeTab === 'grid' 
                  ? 'bg-white text-[#1E3A8A] shadow-xs' 
                  : 'text-zinc-500 hover:text-zinc-800'
              }`}
            >
              <Grid className="w-4 h-4" />
              <span>Classic Directory</span>
            </button>
          </div>
        </div>

        {/* VIEW 1: Interactive Portal Layout */}
        <AnimatePresence mode="wait">
          {activeTab === 'directory' ? (
            <motion.div 
              key="directory-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start min-h-[500px]"
            >
              
              {/* Left Sidebar Service selector (Desktop Only) */}
              <div className="hidden lg:block lg:col-span-4 bg-white border border-zinc-200/60 p-4 sm:p-5 rounded-3xl space-y-2 max-h-[550px] overflow-y-auto shadow-2xs custom-scrollbar">
                <span className="text-[10px] uppercase font-extrabold text-zinc-400 tracking-wider px-3 block mb-2">
                  Select a Service Stream ({liveServicesList.length} total)
                </span>
                <div className="space-y-1">
                  {liveServicesList.map((service) => {
                    const isSelected = service.id === selectedServiceId;
                    return (
                      <button
                        key={service.id}
                        onClick={() => setSelectedServiceId(service.id)}
                        className={`w-full text-left p-3.5 rounded-2xl flex items-center gap-3 transition-all duration-150 cursor-pointer border ${
                          isSelected 
                            ? 'bg-[#1E3A8A] text-white border-transparent shadow-md' 
                            : 'bg-transparent text-zinc-700 hover:bg-zinc-50 border-transparent hover:border-zinc-200'
                        }`}
                      >
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                          isSelected ? 'bg-white/10 text-white' : 'bg-zinc-100 text-[#F97316]'
                        }`}>
                          {service.icon}
                        </div>
                        <div className="truncate">
                          <span className="text-xs sm:text-sm font-bold block leading-tight border-b-0">
                            {service.title}
                          </span>
                          <span className={`text-[10px] block leading-none mt-1 uppercase tracking-wide font-medium ${
                            isSelected ? 'text-amber-200' : 'text-[#F97316]'
                          }`}>
                            {service.tag}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Mobile Service Selector Dropdown (visible on screen sizes below lg) */}
              <div className="block lg:hidden w-full bg-white border border-zinc-200/60 p-4 sm:p-5 rounded-3xl space-y-3 shadow-xs">
                <span className="text-[10px] uppercase font-extrabold text-zinc-400 tracking-wider block">
                  Select from {liveServicesList.length} Premium Services ({liveServicesList.findIndex(s => s.id === selectedServiceId) + 1} of {liveServicesList.length})
                </span>
                <div className="relative">
                  <select
                    value={selectedServiceId}
                    onChange={(e) => setSelectedServiceId(e.target.value)}
                    className="w-full bg-[#1E3A8A]/5 hover:bg-[#1E3A8A]/10 text-[#1E3A8A] font-black text-xs sm:text-sm px-4 py-3.5 rounded-2xl border border-[#1E3A8A]/10 focus:outline-none focus:ring-2 focus:ring-[#F97316]/50 transition-all appearance-none cursor-pointer pr-10"
                  >
                    {liveServicesList.map((service) => (
                      <option key={service.id} value={service.id} className="text-zinc-800 font-bold bg-white text-xs sm:text-sm">
                        {service.title} [{service.tag}]
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-[#1E3A8A]">
                    <ChevronDown className="w-4 h-4 text-[#F97316]" />
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-[9px] text-[#F97316] font-bold uppercase tracking-wider pl-1 pt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] animate-pulse" />
                  <span>Choose any service to view operational specifications below</span>
                </div>
              </div>

              {/* Right Main detailed catalog info panel */}
              <div className="lg:col-span-8 bg-white border border-zinc-200/60 p-6 sm:p-10 rounded-3xl space-y-8 shadow-xs flex flex-col justify-between min-h-[500px]">
                
                <div className="space-y-6">
                  {/* Top line with highlighted category badge */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-100 pb-5">
                    <div className="space-y-1">
                      <span className="text-[10px] bg-[#F97316]/10 text-[#F97316] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full">
                        {currentService.tag}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-[#1E3A8A] mt-2">
                        {currentService.title}
                      </h3>
                      <span className="text-xs sm:text-sm font-semibold text-zinc-500 block">
                        {currentService.subtitle}
                      </span>
                    </div>
                    {/* Floating Accent icon */}
                    <div className="w-14 h-14 bg-[#F97316]/5 rounded-2xl flex items-center justify-center text-[#F97316] shrink-0">
                      {currentService.icon}
                    </div>
                  </div>

                  {/* Dynamic Service Showcase Picture */}
                  <div className="w-full h-56 sm:h-72 rounded-2xl overflow-hidden relative shadow-2xs border border-zinc-150 group shrink-0">
                    <img 
                      src={currentService.imageUrl} 
                      alt={currentService.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
                      onError={(e) => {
                        const target = e.currentTarget;
                        if (target.src.includes('phlogistics.in')) {
                          if (currentService.id === 'jcb-trailer-transport-services') {
                            target.src = "https://images.unsplash.com/photo-1579684389782-64d84b5e901a?auto=format&fit=crop&q=80&w=800&h=500";
                          } else if (currentService.id === 'one-hundred-ft-trailer-transport-service') {
                            target.src = "https://images.unsplash.com/photo-1621259182978-f09e5e2cd091?auto=format&fit=crop&q=80&w=800&h=500";
                          } else if (currentService.id === 'open-truck-transportation-service') {
                            target.src = "https://images.unsplash.com/photo-1501700490588-4335a40bf53a?auto=format&fit=crop&q=80&w=800&h=500";
                          } else if (currentService.id === 'factory-shifting-services') {
                            target.src = "https://images.unsplash.com/photo-1513828583812-747de8f7f185?auto=format&fit=crop&q=80&w=800&h=500";
                          }
                        }
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-3 left-3 bg-white/95 px-2.5 py-1 rounded-lg border border-zinc-100 flex items-center gap-1.5 shadow-sm text-[9px] font-bold text-[#1E3A8A] backdrop-blur-xs">
                      <CheckCircle className="w-3.5 h-3.5 text-[#F97316] shrink-0" />
                      <span>Verified Logistics Stream</span>
                    </div>
                  </div>

                  {/* Main Description (same contents verbatim) */}
                  <div className="space-y-4 text-xs sm:text-sm text-[#4A524D] leading-relaxed">
                    {currentService.description.split('\n\n').map((para, i) => (
                      <p key={i} className="font-semibold">
                        {para}
                      </p>
                    ))}
                  </div>

                  {/* Highlight text indicator */}
                      <div className="bg-amber-50/50 border border-amber-100 p-4 rounded-2xl flex items-start gap-2.5 font-sans">
                        <CheckCircle className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                        <div>
                          <span className="text-[10px] font-bold text-amber-900 uppercase tracking-wider block">Authorized Advantage</span>
                          <span className="text-xs text-[#1E3A8A] font-bold">
                            {currentService.highlight}
                          </span>
                        </div>
                      </div>
                </div>

                {/* Sub details card block */}
                <div className="space-y-4 pt-6 border-t border-zinc-100">
                  <span className="text-[10px] text-zinc-400 font-extrabold uppercase tracking-wider block">
                    Operational Control Specifications
                  </span>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {currentService.specs.map((item, idx) => (
                      <div key={idx} className="bg-[#F8FAFC] border border-zinc-150 p-4 rounded-xl space-y-1.5 flex flex-col justify-between">
                        <span className="text-[9px] uppercase font-bold text-zinc-400 block tracking-wider leading-none">
                          {item.label}
                        </span>
                        <span className="text-xs font-extrabold text-[#1E3A8A] leading-tight flex-1">
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Immediate rates quotation linkage */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-zinc-100/50">
                    <p className="text-[10px] text-zinc-500 font-medium max-w-sm">
                      Need rates instantly? Get a screen-exact custom quote by launching our premium dedicated customer service page with a live reservation form.
                    </p>
                    <div className="flex gap-2 shrink-0">
                      <button 
                        onClick={() => {
                          setViewingFullDetailId(currentService.id);
                          window.scrollTo({ top: 300, behavior: 'smooth' });
                        }}
                        className="inline-flex items-center gap-2 bg-[#F97316] hover:bg-[#ea580c] text-white font-extrabold px-5 py-2.5 rounded-xl text-xs transition-all cursor-pointer shadow-sm hover:scale-102"
                      >
                        <span>Open Dedicated Page Layout</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        onClick={scrollToForm}
                        className="inline-flex items-center gap-2 bg-[#F97316] hover:bg-[#ea580c] text-white font-extrabold px-5 py-2.5 rounded-xl text-xs transition-colors cursor-pointer"
                      >
                        <span>Check Rates</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

              </div>

            </motion.div>
          ) : (
            /* VIEW 2: Staggered Classic Dashboard Grid view */
            <motion.div 
              key="grid-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {liveServicesList.map((item, idx) => (
                <div 
                  key={idx}
                  className="bg-white rounded-3xl border border-zinc-150 shadow-2xs hover:shadow-md hover:border-zinc-200 transition-all duration-300 flex flex-col justify-between overflow-hidden group"
                >
                  {/* Card Thumbnail Image */}
                  <div className="w-full h-44 sm:h-48 overflow-hidden relative border-b border-zinc-100 bg-zinc-50 shrink-0">
                    <img 
                      src={item.imageUrl} 
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      onError={(e) => {
                        const target = e.currentTarget;
                        if (target.src.includes('phlogistics.in')) {
                          if (item.id === 'jcb-trailer-transport-services') {
                            target.src = "https://images.unsplash.com/photo-1579684389782-64d84b5e901a?auto=format&fit=crop&q=80&w=800&h=500";
                          } else if (item.id === 'one-hundred-ft-trailer-transport-service') {
                            target.src = "https://images.unsplash.com/photo-1621259182978-f09e5e2cd091?auto=format&fit=crop&q=80&w=800&h=500";
                          } else if (item.id === 'open-truck-transportation-service') {
                            target.src = "https://images.unsplash.com/photo-1501700490588-4335a40bf53a?auto=format&fit=crop&q=80&w=800&h=500";
                          } else if (item.id === 'factory-shifting-services') {
                            target.src = "https://images.unsplash.com/photo-1513828583812-747de8f7f185?auto=format&fit=crop&q=80&w=800&h=500";
                          }
                        }
                      }}
                    />
                    <div className="absolute top-3 left-3">
                      <span className="text-[9px] text-[#F97316] font-black uppercase tracking-wider bg-white/95 px-2.5 py-1 rounded-full shadow-2xs border border-zinc-200">
                        {item.tag}
                      </span>
                    </div>
                    <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/95 flex items-center justify-center text-[#F97316] shadow-2xs border border-zinc-200">
                      {item.icon}
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="space-y-1 font-sans">
                        <h3 className="text-base font-extrabold text-[#1E3A8A] leading-tight group-hover:text-[#F97316] transition-colors">
                          {item.title}
                        </h3>
                        <span className="text-[10px] font-semibold text-zinc-400 block leading-none">
                          {item.subtitle}
                        </span>
                      </div>

                      {/* Verbatim description paragraph */}
                      <p className="text-xs text-[#4A524D] leading-relaxed font-semibold italic line-clamp-3">
                        "{item.description.replace('\n\n', ' ')}"
                      </p>

                      {/* Specs snippets list */}
                      <div className="space-y-2 pt-4 border-t border-zinc-100">
                        {item.specs.slice(0, 2).map((spec, specIdx) => (
                          <div key={specIdx} className="flex items-center justify-between gap-4 text-[10px]">
                            <span className="text-zinc-500 font-medium">{spec.label}</span>
                            <span className="font-bold text-[#1E3A8A] text-right truncate bg-[#F8FAFC] px-2 py-0.5 rounded-md border border-zinc-200">
                              {spec.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2">
                       <button 
                        onClick={() => {
                          setSelectedServiceId(item.id);
                          setViewingFullDetailId(item.id);
                          window.scrollTo({ top: 300, behavior: 'smooth' });
                         }}
                         className="w-full inline-flex items-center justify-center gap-1.5 bg-[#F97316]/5 text-[#F97316] hover:bg-[#F97316] hover:text-white font-extrabold py-2 px-4 rounded-xl text-xs transition-all cursor-pointer border border-[#F97316]/10"
                       >
                         <span>Read Full Story Details</span>
                         <ArrowRight className="w-3 h-3" />
                       </button>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global Action Banner bottom trigger */}
        <div className="text-center pt-2">
          <button
            onClick={scrollToForm}
            className="bg-[#F97316] hover:bg-[#ea580c] text-white font-extrabold px-8 py-3 rounded-2xl shadow-xs cursor-pointer transition-all duration-150 text-xs sm:text-sm uppercase tracking-wider"
          >
            Check Shipping Rates & Book Now
          </button>
        </div>

      </div>
    </section>
  );
}
