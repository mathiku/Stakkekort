import { WMSLayerConfig } from '../types/map';

const datafordelerApiKey = import.meta.env.VITE_DATAFORDELER_APIKEY;

export const wmsLayers: WMSLayerConfig[] = [
  
  {
   id: 'skaermkort',
   name: 'Skærmkort',
   url: 'https://wms.datafordeler.dk/Dkskaermkort/topo_skaermkort/1.0.0/wms',
   layers: 'dtk_skaermkort',
   format: 'image/png',
   transparent: true,
   requiresPK: false,
   apikey: datafordelerApiKey,
   drawOrder: 0
  },
  {
   id: 'ortofoto',
   name: 'Luftfoto',
   url: 'https://wms.datafordeler.dk/GeoDanmarkOrto/orto_foraar/1.0.0/WMS',
   layers: 'orto_foraar',
   format: 'image/png',
   transparent: true,
   requiresPK: false,
   apikey: datafordelerApiKey,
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