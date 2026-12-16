import type { SectionWrapperTone } from "@/common/section-wrapper/types";

/* branch offices over an interactive Miami map */
export interface ServiceAreasProps {
  tone?: SectionWrapperTone; /* section surface; keeps page section alternation correct */
  map?: boolean /* the Miami map between the two office groups; off, the offices stand as a plain bento */;
}

/* one office pin: [latitude, longitude]; null until real coordinates are approved (no pin drawn) */
interface OfficePin {
  key: string;
  name: string;
  address: string;
  position: readonly [lat: number, lng: number] | null;
}

/* geographic box in degrees */
interface GeoBox {
  west: number;
  south: number;
  east: number;
  north: number;
}

/* map UI strings (MapLibre locale + region label + no-WebGL2 notice) */
interface OfficeMapLabels {
  region: string;
  zoomIn: string;
  zoomOut: string;
  closePopup: string;
  toggleAttribution: string;
  unavailable: string;
}

/* rendering only: style url (provider), initial view, pan limit, pins; services plug in elsewhere */
export interface OfficeMapProps {
  styleUrl: string;
  view: GeoBox;
  limit: GeoBox;
  offices: readonly OfficePin[];
  labels: OfficeMapLabels;
}
