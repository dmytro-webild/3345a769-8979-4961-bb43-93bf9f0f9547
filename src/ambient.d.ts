/* eslint-disable @typescript-eslint/no-explicit-any */
declare module "matter-js" {
  const Matter: any;
  export default Matter;
}

declare namespace Matter {
  type Body = any;
  type Composite = any;
  type Engine = any;
  type Constraint = any;
  type MouseConstraint = any;
}

declare module "maplibre-gl" {
  const maplibregl: any;
  export type StyleSpecification = any;
  export type Map = any;
  export type Marker = any;
  export type NavigationControl = any;
  export const setWorkerUrl: any;
  export const Map: any;
  export const Marker: any;
  export default maplibregl;
}
