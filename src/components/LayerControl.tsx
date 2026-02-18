import React, { useState } from 'react';
import { WMSLayerConfig } from '../types/map';
import { useSiteInfo } from '../hooks/useSiteInfo';
import VejtemaLegend from './vejtemalegend';
import StakkeLegend from './stakkelegend';
import RerunButton from './ScheduleUpdateButton';

interface LayerControlProps {
  layers: WMSLayerConfig[];
  activeLayers: string[];
  onLayerToggle: (layerId: string) => void;
  routeInfo: {
    isVisible: boolean;
    points: [number, number][];
  };
}

const LayerLegend: React.FC<{ layer: WMSLayerConfig }> = ({ layer }) =>
  layer.id === 'stakke' ? <StakkeLegend /> : null;

const SiteInfoHeader: React.FC<{ siteInfo: any }> = ({ siteInfo }) => (
  <div className="px-4 py-2">
    <div className="mb-2">
      <span className="block text-sm text-gray-500 mt-0.5 leading-tight">
        Arbejdsordre:
      </span>
      <span className="block text-sm text-gray-700 mt-0.5 leading-tight">
        {siteInfo.workingsiteid || 'Ikke tilgængelig'}
      </span>
    </div>
    <div className="mb-2">
      <span className="block text-sm text-gray-500 mt-0.5 leading-tight">
        Arbejdsplads:
      </span>
      <span className="block text-sm text-gray-700 mt-0.5 leading-tight">
        {siteInfo.workingsitename || 'Ikke tilgængelig'}
      </span>
    </div>
    <div className="mb-2">
      <span className="block text-sm text-gray-500 mt-0.5 leading-tight">
        Adgangsinfo:
      </span>
      <span className="block text-sm text-gray-700 mt-0.5 leading-tight">
        {siteInfo.roadblock || 'Ikke tilgængelig'}
      </span>
    </div>
  </div>
);

const LayerControl: React.FC<LayerControlProps> = ({
  layers,
  activeLayers,
  onLayerToggle,
  routeInfo
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const siteInfo = useSiteInfo();
  const [isRerunQueued, setIsRerunQueued] = useState(false);
  const [rerunMessage, setRerunMessage] = useState<string | null>(null);

  const visibleLayers = layers.filter(
    layer => !['containermapsymbols', 'vejemapsymbols'].includes(layer.id)
  );

  return (
    <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg z-[1000]">
      {/* Header - always visible */}
      <div 
        className="p-4 cursor-pointer flex items-center justify-between border-b border-gray-200"
        onClick={() => setIsCollapsed(!isCollapsed)}
      >
        <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Lag</span>
        <span className="ml-2 text-gray-500 text-sm">
          {isCollapsed ? '▼' : '▲'}
        </span>
      </div>

      {/* Collapsible content */}
      <div className={`${isCollapsed ? 'hidden' : 'block'}`}>
        {/* Site Info */}
        {siteInfo && (
          <div className="pt-2 border-b border-gray-200">
            <SiteInfoHeader siteInfo={siteInfo} />
          </div>
        )}
        
        {/* Layer list */}
        <div className="p-4 pt-2 max-h-[calc(100vh-8rem)] overflow-y-auto">
          {/* WMS Stakke layer at the top */}
          {(() => {
            const stakkeWMSLayer = visibleLayers.find(layer => layer.id === 'dynamicmappoints');
            return stakkeWMSLayer ? (
              <div key={stakkeWMSLayer.id} className="flex items-start py-1">
                <input
                  type="checkbox"
                  id={stakkeWMSLayer.id}
                  checked={activeLayers.includes(stakkeWMSLayer.id)}
                  onChange={() => onLayerToggle(stakkeWMSLayer.id)}
                  className="mt-1 mr-2.5 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor={stakkeWMSLayer.id} className="text-sm text-gray-700 leading-tight cursor-pointer">
                  {stakkeWMSLayer.name}
                </label>
                {activeLayers.includes(stakkeWMSLayer.id) && <StakkeLegend />}
              </div>
            ) : null;
          })()}
          
          {/* Other WMS layers (excluding the dynamicmappoints which is shown at top) */}
          {visibleLayers
            .filter(layer => layer.id !== 'dynamicmappoints')
            .map((layer) => {
              // For vejtemaview, check if all component layers are active
              const isVejtemaActive = layer.id === 'vejtemaview' 
                ? activeLayers.includes('vejtemaview') && 
                  activeLayers.includes('containermapsymbols') && 
                  activeLayers.includes('vejemapsymbols')
                : activeLayers.includes(layer.id);
              
              return (
                <div key={layer.id} className="flex items-start py-1">
                  <input
                    type="checkbox"
                    id={layer.id}
                    checked={isVejtemaActive}
                    onChange={() => onLayerToggle(layer.id)}
                    className="mt-1 mr-2.5 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <label htmlFor={layer.id} className="text-sm text-gray-700 leading-tight cursor-pointer">
                    {layer.name}
                  </label>
                  {(layer.id === 'vejtemaview') && isVejtemaActive && (
                    <VejtemaLegend />
                  )}
                </div>
              );
            })}


          {/* Route legend */}
          {routeInfo.isVisible && routeInfo.points.length > 0 && (
            <div className="flex items-center mt-2 pt-2 border-t border-gray-200">
              <div className="w-6 h-0.5 bg-blue-600 mr-2"></div>
              <span className="text-sm text-gray-700">Beregnet rute</span>
            </div>
          )}
        </div>
        
        {/* Date field */}
        {siteInfo && (
          <div className="px-4 py-2 border-t border-gray-200">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">Dato for data:</span>
              <span className="text-sm text-gray-700">
                {siteInfo.timestamp ? new Date(siteInfo.timestamp).toLocaleString('da-DK', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }) : 'Ikke tilgængelig'}
              </span>
            </div>
          </div>
        )}
        
        {/* Re-run Button */}
        <RerunButton 
          isQueued={isRerunQueued}
          setIsQueued={setIsRerunQueued}
          message={rerunMessage}
          setMessage={setRerunMessage}
        />
        
      </div>
    </div>
  );
};

export default LayerControl;