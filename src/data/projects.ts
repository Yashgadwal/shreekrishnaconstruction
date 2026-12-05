import { Project } from '@/types/project';

export const PROJECTS: Project[] = [
  {
    id: 'shree-krishna-super-market',
    slug: 'shree-krishna-super-market',
    name: 'Shree Krishna Super Market',
    projectType: 'Commercial',
    availableCategories: ['Commercial Shops', 'Commercial Plots'],
    location: 'In Front of Meghdoodh Dhaba, Indore Road, Ujjain, Madhya Pradesh',
    shortDescription:
      'Highway-facing commercial market complex on Indore–Ujjain Road featuring 6 dedicated commercial plots, 6 front-facing commercial shops, a 20 ft central entrance road, and ample front parking.',
    overview: [
      'Shree Krishna Super Market is a planned commercial development positioned directly along the Indore–Ujjain Highway, opposite Meghdoodh Dhaba in Ujjain.',
      'Designed for retail showrooms, offices, and commercial establishments, the layout spans a 99 ft highway frontage with dedicated 53–54 ft deep front parking areas flanking a 20 ft wide central entrance road.',
      'The project is organized cleanly into 6 independent commercial plots (Plots 1 to 6) in the central zone and 6 commercial shops (Shops 1 to 6) connected by a 10 ft wide rear colony road.',
    ],
    heroImage: '/media/projects/shree-krishna-super-market/render-3d.jpg',
    heroImageAlt: '3D architectural perspective of Shree Krishna Super Market on Indore-Ujjain Highway',
    images: [
      {
        url: '/media/projects/shree-krishna-super-market/render-3d.jpg',
        caption: '3D Aerial View showing 99 ft Indore–Ujjain Highway frontage, parking zone, Plots 1–6, and Shops 1–6',
        alt: 'Shree Krishna Super Market 3D architectural layout render',
        category: '3d-render',
        fit: 'cover',
      },
      {
        url: '/media/projects/shree-krishna-super-market/layout-2d.jpg',
        caption: '2D Commercial Plot Layout Site Plan (Scale 1:200) showing exact plot & shop dimensions',
        alt: 'Shree Krishna Super Market 2D CAD site layout plan',
        category: '2d-plan',
        fit: 'contain',
      },
    ],
    videos: [],
    highlights: [
      {
        label: 'Project Category',
        value: 'Commercial Shops & Commercial Plots',
        iconName: 'Building2',
      },
      {
        label: 'Highway Frontage',
        value: '99 Ft. (Indore–Ujjain Highway)',
        iconName: 'Navigation',
      },
      {
        label: 'Total Inventory',
        value: '6 Shops & 6 Commercial Plots',
        iconName: 'Layers',
      },
      {
        label: 'Internal Roads',
        value: '20 Ft. Entrance Road & 10 Ft. Colony Road',
        iconName: 'Route',
      },
      {
        label: 'Parking Provision',
        value: '53–54 Ft. Deep Front Parking Area',
        iconName: 'Car',
      },
      {
        label: 'Site Depth',
        value: '181 Ft. (Left) / 201 Ft. (Right), 88 Ft. Rear',
        iconName: 'Ruler',
      },
    ],
    verifiedLandmarks: [
      {
        name: 'Indore–Ujjain Highway',
        context: 'Direct 99 ft frontage at site entry',
        type: 'highway',
      },
      {
        name: 'Meghdoodh Dhaba',
        context: 'Located directly in front of the site on Indore Road',
        type: 'landmark',
      },
      {
        name: 'Colony Road (10 Ft. Wide)',
        context: 'Access road along the rear row of Shops 1–6',
        type: 'road',
      },
    ],
    planNote:
      'Based on Commercial Plot Layout Site Plan (Rev A Draft, dated 15-11-2026). All dimensions are in feet as supplied from site sketches and should be verified on site prior to final agreement.',
    units: [
      // Commercial Shops (6 Units)
      {
        id: 'sksm-shop-1',
        title: 'Shop 1',
        category: 'Commercial Shops',
        propertyType: 'Commercial Shop',
        dimensions: '14 ft (front) × 21–25 ft (depth), 14.5 ft (rear)',
        description:
          'Commercial shop unit with rolling shutter access fronting the 10 ft wide colony road inside Shree Krishna Super Market.',
        location: 'In Front of Meghdoodh Dhaba, Indore Road, Ujjain',
        image: '/media/projects/shree-krishna-super-market/render-3d.jpg',
        imageFit: 'cover',
      },
      {
        id: 'sksm-shop-2',
        title: 'Shop 2',
        category: 'Commercial Shops',
        propertyType: 'Commercial Shop',
        dimensions: '14 ft (front) × 25–28 ft (depth), 14.5 ft (rear)',
        description:
          'Commercial retail shop unit positioned alongside the 10 ft colony road with direct visibility from the central entrance corridor.',
        location: 'In Front of Meghdoodh Dhaba, Indore Road, Ujjain',
        image: '/media/projects/shree-krishna-super-market/render-3d.jpg',
        imageFit: 'cover',
      },
      {
        id: 'sksm-shop-3',
        title: 'Shop 3',
        category: 'Commercial Shops',
        propertyType: 'Commercial Shop',
        dimensions: '16 ft (front) × 28–30 ft (depth), 14.5 ft (rear)',
        description:
          'Central commercial shop unit facing the 20 ft entrance boulevard junction and 10 ft colony road.',
        location: 'In Front of Meghdoodh Dhaba, Indore Road, Ujjain',
        image: '/media/projects/shree-krishna-super-market/render-3d.jpg',
        imageFit: 'cover',
      },
      {
        id: 'sksm-shop-4',
        title: 'Shop 4',
        category: 'Commercial Shops',
        propertyType: 'Commercial Shop',
        dimensions: '14.5 ft (front) × 30–33 ft (depth), 14.5 ft (rear)',
        description:
          'Deep-format commercial shop unit adjacent to the central axis of Shree Krishna Super Market.',
        location: 'In Front of Meghdoodh Dhaba, Indore Road, Ujjain',
        image: '/media/projects/shree-krishna-super-market/render-3d.jpg',
        imageFit: 'cover',
      },
      {
        id: 'sksm-shop-5',
        title: 'Shop 5',
        category: 'Commercial Shops',
        propertyType: 'Commercial Shop',
        dimensions: '15 ft (front) × 33–37 ft (depth), 14.5 ft (rear)',
        description:
          'Spacious commercial shop unit offering extended depth up to 37 ft along the 10 ft colony road.',
        location: 'In Front of Meghdoodh Dhaba, Indore Road, Ujjain',
        image: '/media/projects/shree-krishna-super-market/render-3d.jpg',
        imageFit: 'cover',
      },
      {
        id: 'sksm-shop-6',
        title: 'Shop 6',
        category: 'Commercial Shops',
        propertyType: 'Commercial Shop',
        dimensions: '14.5 ft (front) × 37–42 ft (depth), 14.5 ft (rear)',
        description:
          'Deepest commercial shop unit in the row with up to 42 ft depth, suited for retail showroom or storage requirements.',
        location: 'In Front of Meghdoodh Dhaba, Indore Road, Ujjain',
        image: '/media/projects/shree-krishna-super-market/render-3d.jpg',
        imageFit: 'cover',
      },
      // Commercial Plots (6 Units)
      {
        id: 'sksm-plot-1',
        title: 'Plot 1',
        category: 'Commercial Plots',
        propertyType: 'Commercial Plot',
        area: '900 Sq. Ft. (as per 18 × 50 ft drawing)',
        dimensions: '18 × 50 ft',
        description:
          'Front-row commercial plot situated directly behind the 54 ft parking area with convenient highway access.',
        location: 'In Front of Meghdoodh Dhaba, Indore Road, Ujjain',
        image: '/media/projects/shree-krishna-super-market/layout-2d.jpg',
        imageFit: 'contain',
      },
      {
        id: 'sksm-plot-2',
        title: 'Plot 2',
        category: 'Commercial Plots',
        propertyType: 'Commercial Plot',
        area: '900 Sq. Ft. (as per 18 × 50 ft drawing)',
        dimensions: '18 × 50 ft',
        description:
          'Corner-adjacent commercial plot facing both the front parking zone and the 20 ft wide central entrance road.',
        location: 'In Front of Meghdoodh Dhaba, Indore Road, Ujjain',
        image: '/media/projects/shree-krishna-super-market/layout-2d.jpg',
        imageFit: 'contain',
      },
      {
        id: 'sksm-plot-3',
        title: 'Plot 3',
        category: 'Commercial Plots',
        propertyType: 'Commercial Plot',
        area: '900 Sq. Ft. (as per 18 × 50 ft drawing)',
        dimensions: '18 × 50 ft',
        description:
          'Commercial plot bordering the 20 ft wide entrance road on the right wing, ideal for offices or commercial outlets.',
        location: 'In Front of Meghdoodh Dhaba, Indore Road, Ujjain',
        image: '/media/projects/shree-krishna-super-market/layout-2d.jpg',
        imageFit: 'contain',
      },
      {
        id: 'sksm-plot-4',
        title: 'Plot 4',
        category: 'Commercial Plots',
        propertyType: 'Commercial Plot',
        area: '900 Sq. Ft. (as per 18 × 50 ft drawing)',
        dimensions: '18 × 50 ft',
        description:
          'Commercial plot fronting the 53 ft deep right parking zone near the Indore–Ujjain Highway edge.',
        location: 'In Front of Meghdoodh Dhaba, Indore Road, Ujjain',
        image: '/media/projects/shree-krishna-super-market/layout-2d.jpg',
        imageFit: 'contain',
      },
      {
        id: 'sksm-plot-5',
        title: 'Plot 5',
        category: 'Commercial Plots',
        propertyType: 'Commercial Plot',
        dimensions: '34 ft (top) × 46 ft (depth) × 30 ft (bottom)',
        description:
          'Wide commercial plot positioned on the left wing with frontage toward the 20 ft entrance road and rear access toward the 10 ft colony road.',
        location: 'In Front of Meghdoodh Dhaba, Indore Road, Ujjain',
        image: '/media/projects/shree-krishna-super-market/layout-2d.jpg',
        imageFit: 'contain',
      },
      {
        id: 'sksm-plot-6',
        title: 'Plot 6',
        category: 'Commercial Plots',
        propertyType: 'Commercial Plot',
        dimensions: '36 ft (top) × 46 ft (depth) × 35 ft (bottom)',
        description:
          'Generously proportioned commercial plot on the right wing offering dual-sided approach via the 20 ft entrance road and 10 ft colony road.',
        location: 'In Front of Meghdoodh Dhaba, Indore Road, Ujjain',
        image: '/media/projects/shree-krishna-super-market/layout-2d.jpg',
        imageFit: 'contain',
      },
    ],
  },
  {
    id: 'shree-ganesh-super-bazaar',
    slug: 'shree-ganesh-super-bazaar',
    name: 'Shree Ganesh Super Bazaar',
    projectType: 'Commercial',
    availableCategories: ['Commercial Shops', 'Commercial Plots'],
    location: 'Simhastha Bypass Road (Ujjain–Badnagar Road), Ujjain, Madhya Pradesh',
    shortDescription:
      'Strategic commercial plaza spanning 16,888.6 sq. ft. on Simhastha Bypass Road featuring 4 road-facing shutter shops and 8 commercial plots along a 16 ft internal road.',
    overview: [
      'Shree Ganesh Super Bazaar is a commercial plot and shop layout located directly on Simhastha Bypass Road (Ujjain–Badnagar Road) in Ujjain, Madhya Pradesh.',
      'Spanning a total site area of 16,888.6 sq. ft. with a 106 ft frontage along the bypass corridor and a 20 ft external road widening strip, the project offers high highway visibility.',
      'The layout features 4 built-up metal tin-shed shops with shutters right at the bypass front and 8 open commercial plots arranged symmetrically along a 16 ft wide internal road enclosed by a 5 ft boundary wall.',
    ],
    heroImage: '/media/projects/shree-ganesh-super-bazaar/layout-3d-top.jpg',
    heroImageAlt: 'Shree Ganesh Super Bazaar 3D Top View Layout on Simhastha Bypass Road Ujjain',
    images: [
      {
        url: '/media/projects/shree-ganesh-super-bazaar/layout-3d-top.jpg',
        caption: 'Commercial Plot Layout (3D Top View, Rev 3 Draft) showing 4 Shops, 8 Plots, 16 ft Internal Road & Simhastha Bypass Frontage',
        alt: 'Shree Ganesh Super Bazaar 3D top view site plan',
        category: '2d-plan',
        fit: 'contain',
      },
    ],
    videos: [],
    highlights: [
      {
        label: 'Project Category',
        value: 'Commercial Shops & Commercial Plots',
        iconName: 'Building2',
      },
      {
        label: 'Total Site Area',
        value: '16,888.6 Sq. Ft. (as per drawing)',
        iconName: 'Maximize2',
      },
      {
        label: 'Highway Frontage',
        value: '106 Ft. (Simhastha Bypass / Badnagar Road)',
        iconName: 'Navigation',
      },
      {
        label: 'Available Units',
        value: '4 Tin-Shed Shutter Shops & 8 Open Plots',
        iconName: 'Layers',
      },
      {
        label: 'Internal Road',
        value: '16 Ft. Wide Internal Road',
        iconName: 'Route',
      },
      {
        label: 'Boundary & Setback',
        value: '5 Ft. Boundary Wall & 20 Ft. Road Widening Strip',
        iconName: 'ShieldCheck',
      },
    ],
    verifiedLandmarks: [
      {
        name: 'Simhastha Bypass Road',
        context: 'Direct 106 ft site frontage along the bypass corridor',
        type: 'highway',
      },
      {
        name: 'Ujjain–Badnagar Road',
        context: 'Major regional arterial thoroughfare fronting the site',
        type: 'road',
      },
    ],
    planNote:
      'Based on Layout Plan Rev 3 (Draft, dated 18-11-2026). All dimensions are in feet, client-supplied, and not independently surveyed.',
    units: [
      // Commercial Shops (4 Units)
      {
        id: 'sgsb-shop-1',
        title: 'Shop 1',
        category: 'Commercial Shops',
        propertyType: 'Commercial Shop (Tin Shed + Shutter)',
        area: '600 Sq. Ft.',
        dimensions: '15 × 40 ft',
        description:
          'Front-facing metal tin-shed commercial shop with shutter overlooking Simhastha Bypass Road.',
        location: 'Simhastha Bypass Road, Ujjain, Madhya Pradesh',
        image: '/media/projects/shree-ganesh-super-bazaar/layout-3d-top.jpg',
        imageFit: 'contain',
      },
      {
        id: 'sgsb-shop-2',
        title: 'Shop 2',
        category: 'Commercial Shops',
        propertyType: 'Commercial Shop (Tin Shed + Shutter)',
        area: '1,200 Sq. Ft.',
        dimensions: '30 × 40 ft',
        description:
          'Double-width metal tin-shed shop with shutter positioned at the junction of Simhastha Bypass Road and the 16 ft internal road.',
        location: 'Simhastha Bypass Road, Ujjain, Madhya Pradesh',
        image: '/media/projects/shree-ganesh-super-bazaar/layout-3d-top.jpg',
        imageFit: 'contain',
      },
      {
        id: 'sgsb-shop-3',
        title: 'Shop 3',
        category: 'Commercial Shops',
        propertyType: 'Commercial Shop (Tin Shed + Shutter)',
        area: '1,200 Sq. Ft.',
        dimensions: '30 × 40 ft',
        description:
          'Double-width metal tin-shed shop with shutter on the right side of the 16 ft entrance road facing the bypass.',
        location: 'Simhastha Bypass Road, Ujjain, Madhya Pradesh',
        image: '/media/projects/shree-ganesh-super-bazaar/layout-3d-top.jpg',
        imageFit: 'contain',
      },
      {
        id: 'sgsb-shop-4',
        title: 'Shop 4',
        category: 'Commercial Shops',
        propertyType: 'Commercial Shop (Tin Shed + Shutter)',
        area: '600 Sq. Ft.',
        dimensions: '15 × 40 ft',
        description:
          'Commercial shop unit with metal tin shed and shutter along the right bypass frontage.',
        location: 'Simhastha Bypass Road, Ujjain, Madhya Pradesh',
        image: '/media/projects/shree-ganesh-super-bazaar/layout-3d-top.jpg',
        imageFit: 'contain',
      },
      // Commercial Plots (8 Units)
      {
        id: 'sgsb-plot-1',
        title: 'Plot 1',
        category: 'Commercial Plots',
        propertyType: 'Commercial Plot (Open Land)',
        area: '1,350 Sq. Ft.',
        dimensions: '45 × 30 ft',
        description:
          'Open commercial plot located immediately behind Shop 1 & Shop 2 along the 16 ft internal road.',
        location: 'Simhastha Bypass Road, Ujjain, Madhya Pradesh',
        image: '/media/projects/shree-ganesh-super-bazaar/layout-3d-top.jpg',
        imageFit: 'contain',
      },
      {
        id: 'sgsb-plot-2',
        title: 'Plot 2',
        category: 'Commercial Plots',
        propertyType: 'Commercial Plot (Open Land)',
        area: '1,350 Sq. Ft.',
        dimensions: '45 × 30 ft',
        description:
          'Open commercial plot positioned directly behind Shop 3 & Shop 4 facing the 16 ft internal road.',
        location: 'Simhastha Bypass Road, Ujjain, Madhya Pradesh',
        image: '/media/projects/shree-ganesh-super-bazaar/layout-3d-top.jpg',
        imageFit: 'contain',
      },
      {
        id: 'sgsb-plot-3',
        title: 'Plot 3',
        category: 'Commercial Plots',
        propertyType: 'Commercial Plot (Open Land)',
        area: '1,350 Sq. Ft.',
        dimensions: '45 × 30 ft',
        description:
          'Mid-section commercial land parcel on the left wing along the 16 ft wide internal road.',
        location: 'Simhastha Bypass Road, Ujjain, Madhya Pradesh',
        image: '/media/projects/shree-ganesh-super-bazaar/layout-3d-top.jpg',
        imageFit: 'contain',
      },
      {
        id: 'sgsb-plot-4',
        title: 'Plot 4',
        category: 'Commercial Plots',
        propertyType: 'Commercial Plot (Open Land)',
        area: '1,350 Sq. Ft.',
        dimensions: '45 × 30 ft',
        description:
          'Mid-section commercial land parcel on the right wing facing the 16 ft internal road.',
        location: 'Simhastha Bypass Road, Ujjain, Madhya Pradesh',
        image: '/media/projects/shree-ganesh-super-bazaar/layout-3d-top.jpg',
        imageFit: 'contain',
      },
      {
        id: 'sgsb-plot-5',
        title: 'Plot 5',
        category: 'Commercial Plots',
        propertyType: 'Commercial Plot (Open Land)',
        area: '1,350 Sq. Ft.',
        dimensions: '45 × 30 ft',
        description:
          'Commercial land plot on the left wing suited for godown, workshop, or commercial storage.',
        location: 'Simhastha Bypass Road, Ujjain, Madhya Pradesh',
        image: '/media/projects/shree-ganesh-super-bazaar/layout-3d-top.jpg',
        imageFit: 'contain',
      },
      {
        id: 'sgsb-plot-6',
        title: 'Plot 6',
        category: 'Commercial Plots',
        propertyType: 'Commercial Plot (Open Land)',
        area: '1,350 Sq. Ft.',
        dimensions: '45 × 30 ft',
        description:
          'Commercial land plot on the right wing with 30 ft road frontage on the 16 ft internal road.',
        location: 'Simhastha Bypass Road, Ujjain, Madhya Pradesh',
        image: '/media/projects/shree-ganesh-super-bazaar/layout-3d-top.jpg',
        imageFit: 'contain',
      },
      {
        id: 'sgsb-plot-7',
        title: 'Plot 7',
        category: 'Commercial Plots',
        propertyType: 'Commercial Plot (Open Land)',
        dimensions: '45 × 15.5–27.8 ft (slanted rear edge)',
        description:
          'Rear-left commercial plot enclosed by the 5 ft boundary wall along the left and back perimeter.',
        location: 'Simhastha Bypass Road, Ujjain, Madhya Pradesh',
        image: '/media/projects/shree-ganesh-super-bazaar/layout-3d-top.jpg',
        imageFit: 'contain',
      },
      {
        id: 'sgsb-plot-8',
        title: 'Plot 8',
        category: 'Commercial Plots',
        propertyType: 'Commercial Plot (Open Land)',
        dimensions: '45 × 32.2–44.5 ft (slanted rear edge)',
        description:
          'Expansive rear-right commercial plot enclosed by the 5 ft boundary wall along the right and back perimeter.',
        location: 'Simhastha Bypass Road, Ujjain, Madhya Pradesh',
        image: '/media/projects/shree-ganesh-super-bazaar/layout-3d-top.jpg',
        imageFit: 'contain',
      },
    ],
  },
  {
    id: 'shree-krishna-empire',
    slug: 'shree-krishna-empire',
    name: 'Shree Krishna Empire',
    projectType: 'Commercial + Residential',
    availableCategories: ['Commercial Shops', 'Residential Properties'],
    location: 'Survey No. 223 (Part) & 224/1, Gram Nagziri, Tehsil & District Ujjain, Madhya Pradesh',
    shortDescription:
      'Integrated residential and commercial colony at Gram Nagziri featuring 4 road-facing shops, 26 residential plots, a 22 ft main road with turning circle, and a 60×40 ft garden with Mandir.',
    overview: [
      'Shree Krishna Empire is a planned mixed-use residential and commercial colony situated at Survey No. 223 (Part) & 224/1, Gram Nagziri, Tehsil & District Ujjain, Madhya Pradesh.',
      'The front elevation along the 12 m wide exit road (connecting to the 45 m UDA Road) features an entrance arch over a 22 ft main road flanked by 4 commercial shops (Shops S1 to S4, each 20 × 40 ft and 12 ft high with rolling shutters).',
      'Inside the gated 5 ft boundary wall enclosure lie 26 residential plots (P1 to P26 ranging from 1,091 to 1,209 sq. ft.), a 40 ft turning circle at the eastern end, and a dedicated 60 × 40 ft (2,400 sq. ft.) landscaped garden and Mandir.',
    ],
    heroImage: '/media/projects/shree-krishna-empire/entrance-gate-shops.jpg',
    heroImageAlt: 'Shree Krishna Empire front entrance arch and commercial shops S1 to S4 in Ujjain',
    images: [
      {
        url: '/media/projects/shree-krishna-empire/entrance-gate-shops.jpg',
        caption: 'Front Entrance Gate Arch & Commercial Shops (S1 to S4) facing the 12 m wide road',
        alt: 'Shree Krishna Empire entrance gate and shops elevation',
        category: 'elevation',
        fit: 'cover',
      },
      {
        url: '/media/projects/shree-krishna-empire/master-plan-3d-top.jpg',
        caption: '3D Top-Down Colony Layout showing S1–S4, Plots P1–P26, 22 ft Main Road, 40 ft Turning Circle & Garden/Mandir',
        alt: 'Shree Krishna Empire 3D top-down colony layout',
        category: '3d-render',
        fit: 'cover',
      },
      {
        url: '/media/projects/shree-krishna-empire/concept-plan-page-1.png',
        caption: 'Colony Concept Plan Cover – 3D Model Overview & Summary Specifications (102 ft × 439 ft site)',
        alt: 'Shree Krishna Empire concept plan cover page',
        category: '3d-render',
        fit: 'contain',
      },
      {
        url: '/media/projects/shree-krishna-empire/concept-plan-page-2.png',
        caption: 'Sheet 1: 2D Master Plan showing exact dimensions for S1–S4 and P1–P26',
        alt: 'Shree Krishna Empire 2D master plan sheet',
        category: 'master-plan',
        fit: 'contain',
      },
      {
        url: '/media/projects/shree-krishna-empire/concept-plan-page-3.png',
        caption: 'Sheet 2: 3D Colony Views – Entrance Arch, 12 m Road Approach, 60×40 ft Garden & Mandir, and Shops',
        alt: 'Shree Krishna Empire 3D colony views sheet',
        category: '3d-render',
        fit: 'contain',
      },
      {
        url: '/media/projects/shree-krishna-empire/concept-plan-page-4.png',
        caption: 'Sheet 3: Area Budget, Unit Schedule (S1–S4, P1–P26) & Pre-Approval Checklist',
        alt: 'Shree Krishna Empire area budget and unit schedule',
        category: 'schedule',
        fit: 'contain',
      },
      {
        url: '/media/projects/shree-krishna-empire/concept-2-page-1.png',
        caption: 'Alternative Concept 2 Layout (24 Plots + 4 Shops) – Survey No. 223 (Part) & 224/1, Gram Nagziri',
        alt: 'Gram Nagziri Colony Master Plan Concept 2',
        category: '2d-plan',
        fit: 'contain',
      },
    ],
    videos: [],
    documents: [
      {
        title: 'Shree Krishna Empire – Full Concept Plan (PDF)',
        subtitle: '4-Page 2D Master Plan, 3D Views & Complete Area Schedule (27-11-2026)',
        url: '/media/projects/shree-krishna-empire/shree-krishna-empire-concept-plan.pdf',
      },
      {
        title: 'Gram Nagziri Colony Master Plan – Concept 2 (PDF)',
        subtitle: 'Alternative 24-Plot + 4-Shop Layout Plan for Survey No. 223 (Part) & 224/1',
        url: '/media/projects/shree-krishna-empire/gram-nagziri-concept-2.pdf',
      },
    ],
    highlights: [
      {
        label: 'Project Category',
        value: 'Commercial Shops & Residential Plots',
        iconName: 'Building2',
      },
      {
        label: 'Site Dimensions',
        value: '102 Ft. × 439 Ft. (44,778 Sq. Ft. / 4,160 Sqm)',
        iconName: 'Maximize2',
      },
      {
        label: 'Commercial Units',
        value: '4 Shops (20 × 40 Ft. / 800 Sq. Ft., 12 Ft. High)',
        iconName: 'Store',
      },
      {
        label: 'Residential Plots',
        value: '26 Plots (1,091 to 1,209 Sq. Ft.)',
        iconName: 'Home',
      },
      {
        label: 'Road & Turning Circle',
        value: '22 Ft. Wide Main Road & 40 Ft. Turning Circle',
        iconName: 'Route',
      },
      {
        label: 'Community Amenities',
        value: '60 × 40 Ft. (2,400 Sq. Ft.) Garden & Mandir + 5 Ft. Wall',
        iconName: 'Trees',
      },
    ],
    verifiedLandmarks: [
      {
        name: '12 m Wide Exit Road',
        context: 'Direct frontage for Shops S1–S4 and colony entrance gate',
        type: 'road',
      },
      {
        name: '45 m UDA Road',
        context: 'Connected directly via the 12 m wide exit road',
        type: 'highway',
      },
      {
        name: 'Gram Nagziri (Survey No. 223 Part & 224/1)',
        context: 'Tehsil & District Ujjain, Madhya Pradesh',
        type: 'locality',
      },
    ],
    planNote:
      'Concept plan for discussion (Issue date 27-11-2026). Not an approved or surveyed plan: registry plan states 8,160 sqm whereas this 102 × 439 ft concept is 4,160 sqm; subject to surveyor measurement, T&CP/UDA colony layout approval, land-use diversion confirmation, and RERA/colonizer verification prior to sale.',
    units: [
      // Commercial Shops (S1 to S4)
      ...[1, 2, 3, 4].map((num) => ({
        id: `ske-shop-${num}`,
        title: `Shop S${num}`,
        category: 'Commercial Shops' as const,
        propertyType: 'Commercial Shop',
        area: '800 Sq. Ft. (74 Sqm)',
        dimensions: '20 × 40 ft (12 ft height)',
        description: `Front-facing commercial shop S${num} with rolling shutter facing the 12 m wide exit road beside the Shree Krishna Empire entrance arch.`,
        location: 'Survey No. 223 (Part) & 224/1, Gram Nagziri, Ujjain',
        image: '/media/projects/shree-krishna-empire/entrance-gate-shops.jpg',
        imageFit: 'cover' as const,
      })),
      // Residential Plots P1 to P13 (South side: 27.7 x 40 ft)
      ...Array.from({ length: 13 }, (_, idx) => {
        const num = idx + 1;
        return {
          id: `ske-plot-${num}`,
          title: `Residential Plot P${num}`,
          category: 'Residential Properties' as const,
          propertyType: 'Residential Plot',
          area: '1,108 Sq. Ft. (103 Sqm)',
          dimensions: '27.7 × 40 ft',
          description: `South-side residential plot P${num} fronting the 22 ft wide main internal road inside the gated Shree Krishna Empire colony.`,
          location: 'Survey No. 223 (Part) & 224/1, Gram Nagziri, Ujjain',
          image: '/media/projects/shree-krishna-empire/master-plan-3d-top.jpg',
          imageFit: 'cover' as const,
        };
      }),
      // Residential Plots P14 to P24 (North side: 27.3 x 40 ft)
      ...Array.from({ length: 11 }, (_, idx) => {
        const num = idx + 14;
        const nearGarden = num >= 17 && num <= 18 ? ' Located right next to the 60×40 ft Garden & Mandir.' : '';
        return {
          id: `ske-plot-${num}`,
          title: `Residential Plot P${num}`,
          category: 'Residential Properties' as const,
          propertyType: 'Residential Plot',
          area: '1,091 Sq. Ft. (101 Sqm)',
          dimensions: '27.3 × 40 ft',
          description: `North-side residential plot P${num} fronting the 22 ft wide main internal road.${nearGarden}`,
          location: 'Survey No. 223 (Part) & 224/1, Gram Nagziri, Ujjain',
          image: '/media/projects/shree-krishna-empire/master-plan-3d-top.jpg',
          imageFit: 'cover' as const,
        };
      }),
      // Residential Corner Plots P25 & P26 (East end: 39 x 31 ft)
      {
        id: 'ske-plot-25',
        title: 'Residential Plot P25 (Turning Circle Plot)',
        category: 'Residential Properties',
        propertyType: 'Residential Corner Plot',
        area: '1,209 Sq. Ft. (112 Sqm)',
        dimensions: '39 × 31 ft',
        description:
          'Spacious eastern-end corner residential plot positioned at the 40 ft turning circle on the south wing.',
        location: 'Survey No. 223 (Part) & 224/1, Gram Nagziri, Ujjain',
        image: '/media/projects/shree-krishna-empire/master-plan-3d-top.jpg',
        imageFit: 'cover',
      },
      {
        id: 'ske-plot-26',
        title: 'Residential Plot P26 (Turning Circle Plot)',
        category: 'Residential Properties',
        propertyType: 'Residential Corner Plot',
        area: '1,209 Sq. Ft. (112 Sqm)',
        dimensions: '39 × 31 ft',
        description:
          'Spacious eastern-end corner residential plot positioned at the 40 ft turning circle on the north wing.',
        location: 'Survey No. 223 (Part) & 224/1, Gram Nagziri, Ujjain',
        image: '/media/projects/shree-krishna-empire/master-plan-3d-top.jpg',
        imageFit: 'cover',
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export const PROJECT_FILTER_CATEGORIES = [
  'All Projects',
  'Commercial Shops',
  'Commercial Plots',
  'Residential',
] as const;

export type ProjectFilterCategory = (typeof PROJECT_FILTER_CATEGORIES)[number];
