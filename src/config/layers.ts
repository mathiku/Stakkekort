import { WMSLayerConfig } from '../types/map';

export const wmsLayers: WMSLayerConfig[] = [
  
  {
   id: 'skaermkort',
   name: 'Skærmkort',
   url: 'https://api.dataforsyningen.dk/topo_skaermkort_DAF',
   layers: 'dtk_skaermkort',
   format: 'image/png',
   transparent: true,
   requiresPK: false,
   token: '1b6805e6b4e3c9d04af49b8245ab7b20',
   drawOrder: 0
  },
  {
   id: 'ortofoto',
   name: 'Luftfoto',
   url: 'https://api.dataforsyningen.dk/orto_foraar_DAF',
   layers: 'orto_foraar',
   format: 'image/png',
   transparent: true,
   requiresPK: false,
   token: '1b6805e6b4e3c9d04af49b8245ab7b20',
   drawOrder: 1
  },
  {
    id: 'ao',
    name: 'Arbejdsområde',
    url: 'https://hdgis.gis.dk/geoserver/hdgis/wms',
    layers: 'hdgis:DynamicMapStands',
    format: 'image/png',
    transparent: true,
    requiresPK: true,
    drawOrder: 8
  },
  {
    id: 'containermapsymbols',
    name: 'Containermapsymbols',
    url: 'https://hdgis.gis.dk/geoserver/hdgis/wms',
    layers: 'hdgis:MapsymbolsDynamicMapsPoints',
    format: 'image/png',
    transparent: true,
    requiresPK: true,
    drawOrder: 10
  },
  {
    id: 'vejemapsymbols',
    name: 'Vejemapsymbols',
    url: 'https://hdgis.gis.dk/geoserver/hdgis/wms',
    layers: 'hdgis:MapsymbolsDynamicMapsPolygons',
    format: 'image/png',
    transparent: true,
    requiresPK: true,
    drawOrder: 9
  },
  {
    id: 'beregnetrute',
    name: 'Beregnet rute',
    url: 'https://hdgis.gis.dk/geoserver/hdgis/wms',
    layers: 'hdgis:CalculatedRoutesHDStak',
    format: 'image/png',
    transparent: true,
    requiresPK: true,
    drawOrder: 12
  },
  {
    id: 'vejtemaview',
    name: 'Vejtema',
    url: 'https://hdgis.gis.dk/geoserver/hdgis/wms',
    layers: 'hdgis:VejtemaViewDynamic',
    format: 'image/png',
    transparent: true,
    requiresPK: true,
    drawOrder: 7
  },
  {
    id: 'skovkortview',
    name: 'Skovkort',
    url: 'https://hdgis.gis.dk/geoserver/hdgis/wms',
    layers: 'hdgis:SkovkortViewDynamic',
    format: 'image/png',
    transparent: true,
    requiresPK: true,
    drawOrder: 9
  },
  {
    id: 'dynamicmappoints',
    name: 'Stakke',
    url: 'https://hdgis.gis.dk/geoserver/hdgis/wms',
    layers: 'hdgis:DynamicMapPoints',
    format: 'image/png',
    transparent: true,
    requiresPK: true,
    drawOrder: 15,
    params: {
      styles: 'AOpoints' // Using the AOpoints style as shown in the GeoServer interface
    }
  }
];