var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'Open Street Map',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleMaps_1 = new ol.layer.Tile({
            'title': 'Google Maps',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleSatellite_2 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Gandi_16102025_3 = new ol.format.GeoJSON();
var features_Gandi_16102025_3 = format_Gandi_16102025_3.readFeatures(json_Gandi_16102025_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Gandi_16102025_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Gandi_16102025_3.addFeatures(features_Gandi_16102025_3);
var lyr_Gandi_16102025_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Gandi_16102025_3, 
                style: style_Gandi_16102025_3,
                popuplayertitle: 'Gandi_16102025',
                interactive: true,
    title: 'Gandi_16102025<br />\
    <img src="styles/legend/Gandi_16102025_3_0.png" /> <br />\
    <img src="styles/legend/Gandi_16102025_3_1.png" /> 1<br />\
    <img src="styles/legend/Gandi_16102025_3_2.png" /> 2<br />\
    <img src="styles/legend/Gandi_16102025_3_3.png" /> 3<br />\
    <img src="styles/legend/Gandi_16102025_3_4.png" /> 11<br />\
    <img src="styles/legend/Gandi_16102025_3_5.png" /> 111<br />\
    <img src="styles/legend/Gandi_16102025_3_6.png" /> 112<br />\
    <img src="styles/legend/Gandi_16102025_3_7.png" /> 113<br />\
    <img src="styles/legend/Gandi_16102025_3_8.png" /> 114<br />\
    <img src="styles/legend/Gandi_16102025_3_9.png" /> 116<br />\
    <img src="styles/legend/Gandi_16102025_3_10.png" /> 133<br />\
    <img src="styles/legend/Gandi_16102025_3_11.png" /> 134<br />\
    <img src="styles/legend/Gandi_16102025_3_12.png" /> 135<br />\
    <img src="styles/legend/Gandi_16102025_3_13.png" /> 136<br />\
    <img src="styles/legend/Gandi_16102025_3_14.png" /> 137<br />\
    <img src="styles/legend/Gandi_16102025_3_15.png" /> 138<br />\
    <img src="styles/legend/Gandi_16102025_3_16.png" /> 139<br />\
    <img src="styles/legend/Gandi_16102025_3_17.png" /> 142<br />\
    <img src="styles/legend/Gandi_16102025_3_18.png" /> 145<br />\
    <img src="styles/legend/Gandi_16102025_3_19.png" /> 200<br />\
    <img src="styles/legend/Gandi_16102025_3_20.png" /> 203<br />\
    <img src="styles/legend/Gandi_16102025_3_21.png" /> 204<br />\
    <img src="styles/legend/Gandi_16102025_3_22.png" /> 238<br />\
    <img src="styles/legend/Gandi_16102025_3_23.png" /> 242<br />\
    <img src="styles/legend/Gandi_16102025_3_24.png" /> 388<br />\
    <img src="styles/legend/Gandi_16102025_3_25.png" /> 561<br />\
    <img src="styles/legend/Gandi_16102025_3_26.png" /> 585<br />\
    <img src="styles/legend/Gandi_16102025_3_27.png" /> 586<br />' });
var format_JalanMagetan_4 = new ol.format.GeoJSON();
var features_JalanMagetan_4 = format_JalanMagetan_4.readFeatures(json_JalanMagetan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanMagetan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanMagetan_4.addFeatures(features_JalanMagetan_4);
var lyr_JalanMagetan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanMagetan_4, 
                style: style_JalanMagetan_4,
                popuplayertitle: 'Jalan Magetan',
                interactive: true,
    title: 'Jalan Magetan<br />\
    <img src="styles/legend/JalanMagetan_4_0.png" /> Jalan Arteri<br />\
    <img src="styles/legend/JalanMagetan_4_1.png" /> Jalan Kolektor<br />\
    <img src="styles/legend/JalanMagetan_4_2.png" /> Jalan Lokal<br />\
    <img src="styles/legend/JalanMagetan_4_3.png" /> Jalan Setapak<br />\
    <img src="styles/legend/JalanMagetan_4_4.png" /> Jalan Lain<br />' });
var format_TitikGandi_16102025_5 = new ol.format.GeoJSON();
var features_TitikGandi_16102025_5 = format_TitikGandi_16102025_5.readFeatures(json_TitikGandi_16102025_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TitikGandi_16102025_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TitikGandi_16102025_5.addFeatures(features_TitikGandi_16102025_5);
var lyr_TitikGandi_16102025_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TitikGandi_16102025_5, 
                style: style_TitikGandi_16102025_5,
                popuplayertitle: 'Titik Gandi_16102025',
                interactive: true,
                title: '<img src="styles/legend/TitikGandi_16102025_5.png" /> Titik Gandi_16102025'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_GoogleMaps_1.setVisible(true);lyr_GoogleSatellite_2.setVisible(true);lyr_Gandi_16102025_3.setVisible(true);lyr_JalanMagetan_4.setVisible(true);lyr_TitikGandi_16102025_5.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_GoogleMaps_1,lyr_GoogleSatellite_2,lyr_Gandi_16102025_3,lyr_JalanMagetan_4,lyr_TitikGandi_16102025_5];
lyr_Gandi_16102025_3.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'OBJECTID_2': 'OBJECTID_2', 'Join_Count': 'Join_Count', 'OBJECTID': 'OBJECTID', 'OBJECTID_3': 'OBJECTID_3', 'NOZN': 'NOZN', 'PENGGUNAAN': 'PENGGUNAAN', 'SMPBKREL': 'SMPBKREL', 'SMPBAKU': 'SMPBAKU', 'NILAIZN': 'NILAIZN', 'JMLSMPL': 'JMLSMPL', 'NILMIN': 'NILMIN', 'NILMAKS': 'NILMAKS', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'THNNILAI': 'THNNILAI', 'cluster': 'cluster', 'JNSZN': 'JNSZN', 'Luas_M2': 'Luas_M2', 'HISTZONE': 'HISTZONE', 'Nama_Penil': 'Nama_Penil', 'Shape_Leng': 'Shape_Leng', 'STATUS': 'STATUS', 'KESESUAIAN': 'KESESUAIAN', 'KETERANGAN': 'KETERANGAN', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Area': 'Shape_Area', });
lyr_JalanMagetan_4.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'OBJECTID': 'OBJECTID', 'NAMRJL': 'NAMRJL', 'KONRJL': 'KONRJL', 'MATRJL': 'MATRJL', 'FGSRJL': 'FGSRJL', 'UTKRJL': 'UTKRJL', 'TOLRJL': 'TOLRJL', 'WLYRJL': 'WLYRJL', 'AUTRJL': 'AUTRJL', 'KLSRJL': 'KLSRJL', 'SPCRJL': 'SPCRJL', 'JPARJL': 'JPARJL', 'ARHRJL': 'ARHRJL', 'STARJL': 'STARJL', 'KLLRJL': 'KLLRJL', 'MEDRJL': 'MEDRJL', 'LOCRJL': 'LOCRJL', 'JARRJL': 'JARRJL', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'GLOBALID': 'GLOBALID', 'Shape_Leng': 'Shape_Leng', });
lyr_TitikGandi_16102025_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Nomor': 'Nomor', 'No_Sample': 'No_Sample', 'No_Identif': 'No_Identif', 'Nama_Penil': 'Nama_Penil', 'Jenis_Titi': 'Jenis_Titi', 'Tanggal_Pe': 'Tanggal_Pe', 'No_Surat_T': 'No_Surat_T', 'Tanggal_Su': 'Tanggal_Su', 'Titik_Koor': 'Titik_Koor', 'Y': 'Y', 'X': 'X', 'Provinsi': 'Provinsi', 'Kota_Kabup': 'Kota_Kabup', 'Kecamatan': 'Kecamatan', 'Kelurahan_': 'Kelurahan_', 'Alamat': 'Alamat', 'Status_Kep': 'Status_Kep', 'Jenis_Data': 'Jenis_Data', 'Tanggal_Tr': 'Tanggal_Tr', 'Harga_Jual': 'Harga_Jual', 'Responden': 'Responden', 'Nama_Respo': 'Nama_Respo', 'Alamat_Res': 'Alamat_Res', 'No_Telepon': 'No_Telepon', 'Luas_Tanah': 'Luas_Tanah', 'Lebar_Depa': 'Lebar_Depa', 'Panjang_Ke': 'Panjang_Ke', 'Kemiringan': 'Kemiringan', 'Kesesuaian': 'Kesesuaian', 'Lebar_Jala': 'Lebar_Jala', 'Kelas_Jala': 'Kelas_Jala', 'Aksesibili': 'Aksesibili', 'Irigasi': 'Irigasi', 'Drainase': 'Drainase', 'Zoning_Per': 'Zoning_Per', 'Keterangan': 'Keterangan', 'Luas_Bangu': 'Luas_Bangu', 'Jenis_Bang': 'Jenis_Bang', 'Keterang_1': 'Keterang_1', 'Tahun_Pemb': 'Tahun_Pemb', 'Tahun_Reno': 'Tahun_Reno', 'Panjang_Pa': 'Panjang_Pa', 'Lebar_Carp': 'Lebar_Carp', 'Panjang_Ca': 'Panjang_Ca', 'Luas_Carpo': 'Luas_Carpo', 'Keadaan_Fi': 'Keadaan_Fi', 'Biaya_Bang': 'Biaya_Bang', 'Kesimpulan': 'Kesimpulan', 'Keterang_2': 'Keterang_2', 'Jaeak_Surv': 'Jaeak_Surv', 'TANGGAL_IN': 'TANGGAL_IN', 'Catatan_': 'Catatan_', 'STATUS_TIT': 'STATUS_TIT', });
lyr_Gandi_16102025_3.set('fieldImages', {'OBJECTID_1': 'Range', 'OBJECTID_2': 'Range', 'Join_Count': 'TextEdit', 'OBJECTID': 'TextEdit', 'OBJECTID_3': 'TextEdit', 'NOZN': 'TextEdit', 'PENGGUNAAN': 'TextEdit', 'SMPBKREL': 'TextEdit', 'SMPBAKU': 'TextEdit', 'NILAIZN': 'TextEdit', 'JMLSMPL': 'TextEdit', 'NILMIN': 'TextEdit', 'NILMAKS': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'THNNILAI': 'TextEdit', 'cluster': 'TextEdit', 'JNSZN': 'Range', 'Luas_M2': 'TextEdit', 'HISTZONE': 'TextEdit', 'Nama_Penil': 'TextEdit', 'Shape_Leng': 'TextEdit', 'STATUS': 'TextEdit', 'KESESUAIAN': 'TextEdit', 'KETERANGAN': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_JalanMagetan_4.set('fieldImages', {'OBJECTID_1': 'TextEdit', 'OBJECTID': 'TextEdit', 'NAMRJL': 'TextEdit', 'KONRJL': 'TextEdit', 'MATRJL': 'TextEdit', 'FGSRJL': 'TextEdit', 'UTKRJL': 'TextEdit', 'TOLRJL': 'TextEdit', 'WLYRJL': 'TextEdit', 'AUTRJL': 'TextEdit', 'KLSRJL': 'TextEdit', 'SPCRJL': 'TextEdit', 'JPARJL': 'TextEdit', 'ARHRJL': 'TextEdit', 'STARJL': 'TextEdit', 'KLLRJL': 'TextEdit', 'MEDRJL': 'TextEdit', 'LOCRJL': 'TextEdit', 'JARRJL': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'SRS_ID': 'TextEdit', 'GLOBALID': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr_TitikGandi_16102025_5.set('fieldImages', {'OBJECTID': '', 'Nomor': '', 'No_Sample': '', 'No_Identif': '', 'Nama_Penil': '', 'Jenis_Titi': '', 'Tanggal_Pe': '', 'No_Surat_T': '', 'Tanggal_Su': '', 'Titik_Koor': '', 'Y': '', 'X': '', 'Provinsi': '', 'Kota_Kabup': '', 'Kecamatan': '', 'Kelurahan_': '', 'Alamat': '', 'Status_Kep': '', 'Jenis_Data': '', 'Tanggal_Tr': '', 'Harga_Jual': '', 'Responden': '', 'Nama_Respo': '', 'Alamat_Res': '', 'No_Telepon': '', 'Luas_Tanah': '', 'Lebar_Depa': '', 'Panjang_Ke': '', 'Kemiringan': '', 'Kesesuaian': '', 'Lebar_Jala': '', 'Kelas_Jala': '', 'Aksesibili': '', 'Irigasi': '', 'Drainase': '', 'Zoning_Per': '', 'Keterangan': '', 'Luas_Bangu': '', 'Jenis_Bang': '', 'Keterang_1': '', 'Tahun_Pemb': '', 'Tahun_Reno': '', 'Panjang_Pa': '', 'Lebar_Carp': '', 'Panjang_Ca': '', 'Luas_Carpo': '', 'Keadaan_Fi': '', 'Biaya_Bang': '', 'Kesimpulan': '', 'Keterang_2': '', 'Jaeak_Surv': '', 'TANGGAL_IN': '', 'Catatan_': '', 'STATUS_TIT': '', });
lyr_Gandi_16102025_3.set('fieldLabels', {'OBJECTID_1': 'hidden field', 'OBJECTID_2': 'hidden field', 'Join_Count': 'hidden field', 'OBJECTID': 'hidden field', 'OBJECTID_3': 'hidden field', 'NOZN': 'inline label - always visible', 'PENGGUNAAN': 'inline label - always visible', 'SMPBKREL': 'hidden field', 'SMPBAKU': 'hidden field', 'NILAIZN': 'hidden field', 'JMLSMPL': 'hidden field', 'NILMIN': 'hidden field', 'NILMAKS': 'hidden field', 'WADMKK': 'hidden field', 'WADMPR': 'hidden field', 'THNNILAI': 'hidden field', 'cluster': 'hidden field', 'JNSZN': 'hidden field', 'Luas_M2': 'hidden field', 'HISTZONE': 'hidden field', 'Nama_Penil': 'hidden field', 'Shape_Leng': 'hidden field', 'STATUS': 'inline label - always visible', 'KESESUAIAN': 'hidden field', 'KETERANGAN': 'inline label - always visible', 'Shape_Le_1': 'hidden field', 'Shape_Area': 'hidden field', });
lyr_JalanMagetan_4.set('fieldLabels', {'OBJECTID_1': 'no label', 'OBJECTID': 'no label', 'NAMRJL': 'no label', 'KONRJL': 'no label', 'MATRJL': 'no label', 'FGSRJL': 'no label', 'UTKRJL': 'no label', 'TOLRJL': 'no label', 'WLYRJL': 'no label', 'AUTRJL': 'no label', 'KLSRJL': 'no label', 'SPCRJL': 'no label', 'JPARJL': 'no label', 'ARHRJL': 'no label', 'STARJL': 'no label', 'KLLRJL': 'no label', 'MEDRJL': 'no label', 'LOCRJL': 'no label', 'JARRJL': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'SRS_ID': 'no label', 'GLOBALID': 'no label', 'Shape_Leng': 'no label', });
lyr_TitikGandi_16102025_5.set('fieldLabels', {'OBJECTID': 'hidden field', 'Nomor': 'inline label - always visible', 'No_Sample': 'inline label - visible with data', 'No_Identif': 'hidden field', 'Nama_Penil': 'inline label - always visible', 'Jenis_Titi': 'inline label - always visible', 'Tanggal_Pe': 'hidden field', 'No_Surat_T': 'hidden field', 'Tanggal_Su': 'hidden field', 'Titik_Koor': 'hidden field', 'Y': 'hidden field', 'X': 'hidden field', 'Provinsi': 'hidden field', 'Kota_Kabup': 'inline label - always visible', 'Kecamatan': 'inline label - always visible', 'Kelurahan_': 'inline label - always visible', 'Alamat': 'hidden field', 'Status_Kep': 'inline label - always visible', 'Jenis_Data': 'inline label - always visible', 'Tanggal_Tr': 'inline label - always visible', 'Harga_Jual': 'inline label - always visible', 'Responden': 'inline label - always visible', 'Nama_Respo': 'hidden field', 'Alamat_Res': 'hidden field', 'No_Telepon': 'hidden field', 'Luas_Tanah': 'inline label - always visible', 'Lebar_Depa': 'inline label - always visible', 'Panjang_Ke': 'inline label - always visible', 'Kemiringan': 'hidden field', 'Kesesuaian': 'hidden field', 'Lebar_Jala': 'hidden field', 'Kelas_Jala': 'hidden field', 'Aksesibili': 'hidden field', 'Irigasi': 'hidden field', 'Drainase': 'hidden field', 'Zoning_Per': 'hidden field', 'Keterangan': 'hidden field', 'Luas_Bangu': 'inline label - always visible', 'Jenis_Bang': 'hidden field', 'Keterang_1': 'hidden field', 'Tahun_Pemb': 'inline label - always visible', 'Tahun_Reno': 'inline label - always visible', 'Panjang_Pa': 'hidden field', 'Lebar_Carp': 'hidden field', 'Panjang_Ca': 'hidden field', 'Luas_Carpo': 'hidden field', 'Keadaan_Fi': 'hidden field', 'Biaya_Bang': 'hidden field', 'Kesimpulan': 'hidden field', 'Keterang_2': 'hidden field', 'Jaeak_Surv': 'hidden field', 'TANGGAL_IN': 'hidden field', 'Catatan_': 'inline label - always visible', 'STATUS_TIT': 'inline label - always visible', });
lyr_TitikGandi_16102025_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});