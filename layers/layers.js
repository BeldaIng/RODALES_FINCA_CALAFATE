var wms_layers = [];

var lyr_BASEORTOFOTO2024_0 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://terramapas.icv.gva.es/0202_2024CVAL0025",
                              attributions: ' ',
                              params: {
                                "LAYERS": "2024CVAL0025_RGB",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'BASE ORTOFOTO 2024',
                            popuplayertitle: 'BASE ORTOFOTO 2024',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_BASEORTOFOTO2024_0, 0]);
var format_LMITESMUNICIPALESCV_1 = new ol.format.GeoJSON();
var features_LMITESMUNICIPALESCV_1 = format_LMITESMUNICIPALESCV_1.readFeatures(json_LMITESMUNICIPALESCV_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LMITESMUNICIPALESCV_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LMITESMUNICIPALESCV_1.addFeatures(features_LMITESMUNICIPALESCV_1);
var lyr_LMITESMUNICIPALESCV_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LMITESMUNICIPALESCV_1, 
                style: style_LMITESMUNICIPALESCV_1,
                popuplayertitle: 'LÍMITES MUNICIPALES C.V.',
                interactive: true,
                title: '<img src="styles/legend/LMITESMUNICIPALESCV_1.png" /> LÍMITES MUNICIPALES C.V.'
            });
var format_TRMINOSMUNICIPALESDECASTALLAYPETRER_2 = new ol.format.GeoJSON();
var features_TRMINOSMUNICIPALESDECASTALLAYPETRER_2 = format_TRMINOSMUNICIPALESDECASTALLAYPETRER_2.readFeatures(json_TRMINOSMUNICIPALESDECASTALLAYPETRER_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TRMINOSMUNICIPALESDECASTALLAYPETRER_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TRMINOSMUNICIPALESDECASTALLAYPETRER_2.addFeatures(features_TRMINOSMUNICIPALESDECASTALLAYPETRER_2);
var lyr_TRMINOSMUNICIPALESDECASTALLAYPETRER_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TRMINOSMUNICIPALESDECASTALLAYPETRER_2, 
                style: style_TRMINOSMUNICIPALESDECASTALLAYPETRER_2,
                popuplayertitle: 'TÉRMINOS MUNICIPALES DE CASTALLA Y PETRER',
                interactive: true,
                title: '<img src="styles/legend/TRMINOSMUNICIPALESDECASTALLAYPETRER_2.png" /> TÉRMINOS MUNICIPALES DE CASTALLA Y PETRER'
            });
var format_RODALESFINCACALAFATE_3 = new ol.format.GeoJSON();
var features_RODALESFINCACALAFATE_3 = format_RODALESFINCACALAFATE_3.readFeatures(json_RODALESFINCACALAFATE_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RODALESFINCACALAFATE_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RODALESFINCACALAFATE_3.addFeatures(features_RODALESFINCACALAFATE_3);
var lyr_RODALESFINCACALAFATE_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RODALESFINCACALAFATE_3, 
                style: style_RODALESFINCACALAFATE_3,
                popuplayertitle: 'RODALES FINCA CALAFATE',
                interactive: true,
    title: 'RODALES FINCA CALAFATE<br />\
    <img src="styles/legend/RODALESFINCACALAFATE_3_0.png" /> Claras/clareos/resalveos+ desbroces<br />\
    <img src="styles/legend/RODALESFINCACALAFATE_3_1.png" /> Claras/clareos+poda+desbroces<br />\
    <img src="styles/legend/RODALESFINCACALAFATE_3_2.png" /> Fajas_nueva apertura<br />\
    <img src="styles/legend/RODALESFINCACALAFATE_3_3.png" /> Otros usos forestales<br />\
    <img src="styles/legend/RODALESFINCACALAFATE_3_4.png" /> Sin actuacion<br />\
    <img src="styles/legend/RODALESFINCACALAFATE_3_5.png" /> Solo Actuaciones fitosanitarias<br />' });
var format_PERMETROFINCACALAFATE_4 = new ol.format.GeoJSON();
var features_PERMETROFINCACALAFATE_4 = format_PERMETROFINCACALAFATE_4.readFeatures(json_PERMETROFINCACALAFATE_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PERMETROFINCACALAFATE_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PERMETROFINCACALAFATE_4.addFeatures(features_PERMETROFINCACALAFATE_4);
var lyr_PERMETROFINCACALAFATE_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PERMETROFINCACALAFATE_4, 
                style: style_PERMETROFINCACALAFATE_4,
                popuplayertitle: 'PERÍMETRO FINCA CALAFATE',
                interactive: true,
                title: '<img src="styles/legend/PERMETROFINCACALAFATE_4.png" /> PERÍMETRO FINCA CALAFATE'
            });
var lyr_NOMENCLTORTOPONMICO_5 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://terramapas.icv.gva.es/0103_NTV",
                              attributions: ' ',
                              params: {
                                "LAYERS": "OWS_0103_NTV",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'NOMENCLÁTOR TOPONÍMICO',
                            popuplayertitle: 'NOMENCLÁTOR TOPONÍMICO',
                            type: '',
                            opacity: 0.700000,
                            
                            
                          });
              wms_layers.push([lyr_NOMENCLTORTOPONMICO_5, 0]);
var group_ORTOFOTOS = new ol.layer.Group({
                                layers: [lyr_BASEORTOFOTO2024_0,],
                                fold: 'open',
                                title: 'ORTOFOTOS'});

lyr_BASEORTOFOTO2024_0.setVisible(true);lyr_LMITESMUNICIPALESCV_1.setVisible(true);lyr_TRMINOSMUNICIPALESDECASTALLAYPETRER_2.setVisible(true);lyr_RODALESFINCACALAFATE_3.setVisible(true);lyr_PERMETROFINCACALAFATE_4.setVisible(true);lyr_NOMENCLTORTOPONMICO_5.setVisible(true);
var layersList = [group_ORTOFOTOS,lyr_LMITESMUNICIPALESCV_1,lyr_TRMINOSMUNICIPALESDECASTALLAYPETRER_2,lyr_RODALESFINCACALAFATE_3,lyr_PERMETROFINCACALAFATE_4,lyr_NOMENCLTORTOPONMICO_5];
lyr_LMITESMUNICIPALESCV_1.set('fieldAliases', {'INSPIREID': 'INSPIREID', 'COUNTRY': 'COUNTRY', 'NATLEV': 'NATLEV', 'NATLEVNAME': 'NATLEVNAME', 'NATCODE': 'NATCODE', 'NAMEUNIT': 'NAMEUNIT', 'CODNUT1': 'CODNUT1', 'CODNUT2': 'CODNUT2', 'CODNUT3': 'CODNUT3', });
lyr_TRMINOSMUNICIPALESDECASTALLAYPETRER_2.set('fieldAliases', {'INSPIREID': 'INSPIREID', 'COUNTRY': 'COUNTRY', 'NATLEV': 'NATLEV', 'NATLEVNAME': 'NATLEVNAME', 'NATCODE': 'NATCODE', 'NAMEUNIT': 'NAMEUNIT', 'CODNUT1': 'CODNUT1', 'CODNUT2': 'CODNUT2', 'CODNUT3': 'CODNUT3', });
lyr_RODALESFINCACALAFATE_3.set('fieldAliases', {'CUARTEL': 'CUARTEL', 'CANTON': 'CANTON', 'Rodal_': 'Rodal_', 'CODIGO _R': 'CODIGO _R', 'TIPO': 'TIPO', 'ACTUACION': 'ACTUACION', 'ANUALIDAD': 'ANUALIDAD', 'VEGET': 'VEGET', 'FCC': 'FCC', 'PTE': 'PTE', 'ORIENT': 'ORIENT', 'SUP_': 'SUP_', 'Trat. ant.': 'Trat. ant.', });
lyr_PERMETROFINCACALAFATE_4.set('fieldAliases', {'TIPO': 'TIPO', 'PARCELA': 'PARCELA', 'COORX': 'COORX', 'COORY': 'COORY', 'VIA': 'VIA', 'NUMERO': 'NUMERO', 'AREA': 'AREA', 'NINTERNO': 'NINTERNO', 'PCAT1': 'PCAT1', 'PCAT2': 'PCAT2', 'REFCAT': 'REFCAT', 'SUP_C': 'SUP_C', });
lyr_LMITESMUNICIPALESCV_1.set('fieldImages', {'INSPIREID': 'TextEdit', 'COUNTRY': 'TextEdit', 'NATLEV': 'TextEdit', 'NATLEVNAME': 'TextEdit', 'NATCODE': 'TextEdit', 'NAMEUNIT': 'TextEdit', 'CODNUT1': 'TextEdit', 'CODNUT2': 'TextEdit', 'CODNUT3': 'TextEdit', });
lyr_TRMINOSMUNICIPALESDECASTALLAYPETRER_2.set('fieldImages', {'INSPIREID': 'TextEdit', 'COUNTRY': 'TextEdit', 'NATLEV': 'TextEdit', 'NATLEVNAME': 'TextEdit', 'NATCODE': 'TextEdit', 'NAMEUNIT': 'TextEdit', 'CODNUT1': 'TextEdit', 'CODNUT2': 'TextEdit', 'CODNUT3': 'TextEdit', });
lyr_RODALESFINCACALAFATE_3.set('fieldImages', {'CUARTEL': 'TextEdit', 'CANTON': 'TextEdit', 'Rodal_': 'TextEdit', 'CODIGO _R': 'TextEdit', 'TIPO': 'TextEdit', 'ACTUACION': 'TextEdit', 'ANUALIDAD': 'TextEdit', 'VEGET': 'TextEdit', 'FCC': 'TextEdit', 'PTE': 'TextEdit', 'ORIENT': 'TextEdit', 'SUP_': 'TextEdit', 'Trat. ant.': 'TextEdit', });
lyr_PERMETROFINCACALAFATE_4.set('fieldImages', {'TIPO': 'TextEdit', 'PARCELA': 'TextEdit', 'COORX': 'TextEdit', 'COORY': 'TextEdit', 'VIA': 'TextEdit', 'NUMERO': 'TextEdit', 'AREA': 'TextEdit', 'NINTERNO': 'TextEdit', 'PCAT1': 'TextEdit', 'PCAT2': 'TextEdit', 'REFCAT': 'TextEdit', 'SUP_C': 'TextEdit', });
lyr_LMITESMUNICIPALESCV_1.set('fieldLabels', {'INSPIREID': 'no label', 'COUNTRY': 'no label', 'NATLEV': 'no label', 'NATLEVNAME': 'no label', 'NATCODE': 'no label', 'NAMEUNIT': 'no label', 'CODNUT1': 'no label', 'CODNUT2': 'no label', 'CODNUT3': 'no label', });
lyr_TRMINOSMUNICIPALESDECASTALLAYPETRER_2.set('fieldLabels', {'INSPIREID': 'no label', 'COUNTRY': 'no label', 'NATLEV': 'no label', 'NATLEVNAME': 'no label', 'NATCODE': 'no label', 'NAMEUNIT': 'no label', 'CODNUT1': 'no label', 'CODNUT2': 'no label', 'CODNUT3': 'no label', });
lyr_RODALESFINCACALAFATE_3.set('fieldLabels', {'CUARTEL': 'inline label - visible with data', 'CANTON': 'inline label - visible with data', 'Rodal_': 'inline label - visible with data', 'CODIGO _R': 'inline label - visible with data', 'TIPO': 'inline label - visible with data', 'ACTUACION': 'inline label - visible with data', 'ANUALIDAD': 'inline label - visible with data', 'VEGET': 'inline label - visible with data', 'FCC': 'inline label - visible with data', 'PTE': 'inline label - visible with data', 'ORIENT': 'inline label - visible with data', 'SUP_': 'inline label - visible with data', 'Trat. ant.': 'inline label - visible with data', });
lyr_PERMETROFINCACALAFATE_4.set('fieldLabels', {'TIPO': 'inline label - visible with data', 'PARCELA': 'inline label - visible with data', 'COORX': 'inline label - visible with data', 'COORY': 'inline label - visible with data', 'VIA': 'inline label - visible with data', 'NUMERO': 'inline label - visible with data', 'AREA': 'inline label - visible with data', 'NINTERNO': 'inline label - visible with data', 'PCAT1': 'inline label - visible with data', 'PCAT2': 'inline label - visible with data', 'REFCAT': 'inline label - visible with data', 'SUP_C': 'inline label - visible with data', });
lyr_PERMETROFINCACALAFATE_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});