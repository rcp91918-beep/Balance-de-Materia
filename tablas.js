/* ============================================================
   tablas.js · Tablas de tuberías para TermoBalance
   Traslado fiel de la sección "Tablas" del programa Tuberías.
   Cada categoría es un botón del menú (Tuberías, Agua y fluidos,
   Rugosidad y fT, Presión de vapor, Accesorios y K, Cambios de
   sección, Conversiones). Uso: TablasTub.abrir('Tuberías')
   ============================================================ */
(function () {
'use strict';
const DATA = {"T":{"Acero comercial Cédula 40":{"cat":"Tuberías","cols":["NPS (in)","DN (mm)","Diámetro Exterior (in)","Diámetro Exterior (mm)","Espesor (in)","Espesor (mm)","Diámetro Interior (in)","Diámetro Interior (ft)","Diámetro Interior (mm)","Área de Flujo (ft²)","Área de Flujo (m²)","D/ε"],"filas":[[0.125,6,0.41,10.3,0.07,1.73,0.269,0.022,6.8,0.00039,3.66e-05,147.25],[0.25,8,0.54,13.7,0.09,2.24,0.364,0.03,9.2,0.00072,6.717e-05,200],[0.375,10,0.68,17.1,0.09,2.31,0.493,0.04,12.5,0.00133,0.0001236,272.54],[0.5,15,0.84,21.3,0.11,2.77,0.622,0.05,15.8,0.00211,0.000196,345.07],[0.75,20,1.05,26.7,0.11,2.87,0.824,0.06,20.9,0.0037,0.0003437,457.17],[1,25,1.32,33.4,0.13,3.38,1.049,0.08,26.6,0.006,0.0005574,579.13],[1.25,32,1.66,42.2,0.14,3.56,1.38,0.11,35.1,0.01039,0.0009653,764.86],[1.5,40,1.9,48.3,0.15,3.68,1.61,0.13,40.9,0.01414,0.001314,891.23],[2,50,2.38,60.3,0.15,3.91,2.067,0.17,52.5,0.02333,0.002168,1143.99],[2.5,65,2.88,73,0.2,5.16,2.469,0.2,62.7,0.03326,0.00309,1368.19],[3,80,3.5,88.9,0.22,5.49,3.068,0.25,77.9,0.05132,0.004768,1700.07],[3.5,90,4,102,0.23,5.74,3.548,0.29,90.1,0.06868,0.006381,1966.01],[4,100,4.5,114,0.24,6.02,4.026,0.33,102,0.0884,0.008213,2228.7],[5,125,5.56,141,0.26,6.55,5.047,0.42,128,0.1391,0.01291,2794.64],[6,150,6.63,168,0.28,7.11,6.065,0.5,154,0.2006,0.01864,3357.25],[8,200,8.63,219,0.32,8.18,7.981,0.66,203,0.3472,0.03226,4423.19],[10,250,10.8,273,0.37,9.27,10.02,0.83,255,0.5479,0.0509,5555.07],[12,300,12.8,324,0.41,10.3,11.94,0.99,303,0.7771,0.07219,6610.14],[14,350,14,356,0.44,11.1,13.13,1.09,333,0.9396,0.08729,7266.23],[16,400,16,406,0.51,12.7,15,1.25,381,1.227,0.114,8307.97],[18,450,18,457,0.56,14.3,16.88,1.4,429,1.553,0.1443,9349.71],[20,500,20,508,0.59,15.1,18.81,1.56,478,1.931,0.1794,10422.32],[24,600,24,610,0.69,17.5,22.63,1.88,575,2.792,0.2594,12536.67]],"etq":["1/8\" (DN 6)","1/4\" (DN 8)","3/8\" (DN 10)","1/2\" (DN 15)","3/4\" (DN 20)","1\" (DN 25)","1 1/4\" (DN 32)","1 1/2\" (DN 40)","2\" (DN 50)","2 1/2\" (DN 65)","3\" (DN 80)","3 1/2\" (DN 90)","4\" (DN 100)","5\" (DN 125)","6\" (DN 150)","8\" (DN 200)","10\" (DN 250)","12\" (DN 300)","14\" (DN 350)","16\" (DN 400)","18\" (DN 450)","20\" (DN 500)","24\" (DN 600)"],"tub":[6,0.0254],"nps":true},"Acero comercial Cédula 80":{"cat":"Tuberías","cols":["NPS (in)","DN (mm)","Diámetro Exterior (in)","Diámetro Exterior (mm)","Espesor (in)","Espesor (mm)","Diámetro Interior (in)","Diámetro Interior (ft)","Diámetro Interior (mm)","Área de Flujo (ft²)","Área de Flujo (m²)","D/ε"],"filas":[[0.125,6,0.41,10.3,0.1,2.41,0.215,0.0179,5.5,0.00025,2.35e-05,119.45],[0.25,8,0.54,13.7,0.12,3.02,0.302,0.025,7.7,0.0005,4.617e-05,167.7],[0.375,10,0.68,17.1,0.13,3.2,0.423,0.0353,10.7,0.00098,9.067e-05,233.97],[0.5,15,0.84,21.3,0.15,3.73,0.546,0.0455,13.9,0.00162,0.000151,302.75],[0.75,20,1.05,26.7,0.15,3.91,0.742,0.0618,18.8,0.003,0.0002787,410.35],[1,25,1.32,33.4,0.18,4.55,0.957,0.0798,24.3,0.00499,0.0004636,530.13],[1.25,32,1.66,42.2,0.19,4.85,1.278,0.1065,32.5,0.00891,0.0008278,708.26],[1.5,40,1.9,48.3,0.2,5.08,1.5,0.125,38.1,0.01227,0.00114,830.8],[2,50,2.38,60.3,0.22,5.54,1.939,0.1616,49.3,0.02051,0.001905,1074.54],[2.5,65,2.88,73,0.28,7.01,2.323,0.1936,59,0.02944,0.002735,1286.64],[3,80,3.5,88.9,0.3,7.62,2.9,0.2417,73.7,0.0459,0.004264,1606.75],[3.5,90,4,102,0.32,8.08,3.364,0.2803,85.4,0.06174,0.005736,1862.59],[4,100,4.5,114,0.34,8.56,3.826,0.3188,97.2,0.07986,0.007419,2119.19],[5,125,5.56,141,0.38,9.53,4.813,0.4011,122,0.1263,0.01173,2663.09],[6,150,6.63,168,0.43,11,5.761,0.4801,146,0.181,0.01682,3187.29],[8,200,8.63,219,0.5,12.7,7.625,0.6354,194,0.3174,0.02949,4226.7],[10,250,10.8,273,0.59,15.1,9.564,0.7972,243,0.4986,0.04632,5297.97],[12,300,12.8,324,0.69,17.5,11.38,0.948,289,0.7056,0.06555,6301.3],[14,350,14,356,0.75,19.1,12.5,1.042,318,0.8521,0.07916,6929.86],[16,400,16,406,0.84,21.4,14.31,1.193,364,1.117,0.1038,7933.19],[18,450,18,457,0.94,23.8,16.13,1.344,410,1.418,0.1317,8936.52],[20,500,20,508,1.03,26.2,17.94,1.495,456,1.755,0.163,9939.86],[24,600,24,610,1.22,30.9,21.56,1.797,548,2.535,0.2344,11946.52]],"etq":["1/8\" (DN 6)","1/4\" (DN 8)","3/8\" (DN 10)","1/2\" (DN 15)","3/4\" (DN 20)","1\" (DN 25)","1 1/4\" (DN 32)","1 1/2\" (DN 40)","2\" (DN 50)","2 1/2\" (DN 65)","3\" (DN 80)","3 1/2\" (DN 90)","4\" (DN 100)","5\" (DN 125)","6\" (DN 150)","8\" (DN 200)","10\" (DN 250)","12\" (DN 300)","14\" (DN 350)","16\" (DN 400)","18\" (DN 450)","20\" (DN 500)","24\" (DN 600)"],"tub":[6,0.0254],"nps":true},"Tubo G1 (OD y espesor)":{"cat":"Tuberías","cols":["Diámetro Exterior (in)","Diámetro Exterior (mm)","Espesor (in)","Espesor (mm)","Diámetro Interior (in)","Diámetro Interior (ft)","Diámetro Interior (mm)","Área de Flujo (ft²)","Área de Flujo (m²)"],"filas":[["1/8",3.18,0.032,0.813,0.061,0.00508,1.549,2.029e-05,1.885e-06],["1/8",3.18,0.035,0.889,0.055,0.00458,1.397,1.65e-05,1.533e-06],["3/16",4.76,0.032,0.813,0.124,0.01029,3.137,8.319e-05,7.728e-06],["3/16",4.76,0.035,0.889,0.117,0.00979,2.985,7.53e-05,6.996e-06],["1/4",6.35,0.035,0.889,0.18,0.015,4.572,0.0001767,1.642e-05],["1/4",6.35,0.049,1.24,0.152,0.01267,3.861,0.000126,1.171e-05],["5/16",7.94,0.035,0.889,0.243,0.02021,6.16,0.0003207,2.98e-05],["5/16",7.94,0.049,1.24,0.215,0.01788,5.448,0.0002509,2.331e-05],["3/8",9.53,0.035,0.889,0.305,0.0254,7.747,0.0005074,4.714e-05],["3/8",9.53,0.049,1.24,0.277,0.02308,7.036,0.0004185,3.888e-05],["1/2",12.7,0.049,1.24,0.402,0.0335,10.21,0.0008814,8.189e-05],["1/2",12.7,0.065,1.65,0.37,0.0308,9.4,0.0007467,6.937e-05],["5/8",15.88,0.049,1.24,0.527,0.04392,13.39,0.001515,0.0001407],["5/8",15.88,0.065,1.65,0.495,0.04125,12.57,0.001336,0.0001242],["3/4",19.05,0.049,1.24,0.652,0.05433,16.56,0.002319,0.0002154],["3/4",19.05,0.065,1.65,0.62,0.05167,15.75,0.002097,0.0001948],["7/8",22.23,0.049,1.24,0.777,0.06475,19.74,0.003293,0.0003059],["7/8",22.23,0.065,1.65,0.745,0.06208,18.92,0.003027,0.0002812],[1,25.4,0.065,1.65,0.87,0.0725,22.1,0.004128,0.0003835],[1,25.4,0.083,2.11,0.834,0.0695,21.18,0.003794,0.0003524],[1.25,31.75,0.065,1.65,1.12,0.09333,28.45,0.006842,0.0006356],[1.25,31.75,0.083,2.11,1.084,0.09033,27.53,0.006409,0.0005954],[1.5,38.1,0.065,1.65,1.37,0.1142,34.8,0.01024,0.000951],[1.5,38.1,0.083,2.11,1.334,0.1112,33.88,0.009706,0.0009017],[1.75,44.45,0.065,1.65,1.62,0.135,41.15,0.01431,0.00133],[1.75,44.45,0.083,2.11,1.584,0.132,40.23,0.01368,0.001271],[2,50.8,0.065,1.65,1.87,0.1558,47.5,0.01907,0.001772],[2,50.8,0.083,2.11,1.834,0.1528,46.58,0.01835,0.001704]],"etq":["OD 3.18 mm · t 0.813 mm","OD 3.18 mm · t 0.889 mm","OD 4.76 mm · t 0.813 mm","OD 4.76 mm · t 0.889 mm","OD 6.35 mm · t 0.889 mm","OD 6.35 mm · t 1.24 mm","OD 7.94 mm · t 0.889 mm","OD 7.94 mm · t 1.24 mm","OD 9.53 mm · t 0.889 mm","OD 9.53 mm · t 1.24 mm","OD 12.7 mm · t 1.24 mm","OD 12.7 mm · t 1.65 mm","OD 15.88 mm · t 1.24 mm","OD 15.88 mm · t 1.65 mm","OD 19.05 mm · t 1.24 mm","OD 19.05 mm · t 1.65 mm","OD 22.23 mm · t 1.24 mm","OD 22.23 mm · t 1.65 mm","OD 25.4 mm · t 1.65 mm","OD 25.4 mm · t 2.11 mm","OD 31.75 mm · t 1.65 mm","OD 31.75 mm · t 2.11 mm","OD 38.1 mm · t 1.65 mm","OD 38.1 mm · t 2.11 mm","OD 44.45 mm · t 1.65 mm","OD 44.45 mm · t 2.11 mm","OD 50.8 mm · t 1.65 mm","OD 50.8 mm · t 2.11 mm"],"tub":[4,0.0254]},"Tubo G2 (OD, t, ID)":{"cat":"Tuberías","cols":["Diámetro Exterior OD (mm)","Espesor de pared t (mm)","Diámetro Interior ID (mm)","Área de Flujo A (m²)"],"filas":[[6,0.8,4.4,1.521e-05],[6,1,4,1.257e-05],[8,1,6,2.827e-05],[8,1.2,5.6,2.463e-05],[15,1.2,12.6,0.0001247],[15,1.5,12,0.0001131],[20,1.2,17.6,0.0002433],[20,1.5,17,0.000227],[25,1.5,22,0.0003801],[25,2,21,0.0003464],[32,1.5,29,0.0006605],[32,2,28,0.0006158],[40,1.5,37,0.001075],[40,2,36,0.001018],[50,1.5,47,0.001735],[50,2,46,0.001662],[60,2,56,0.002463],[60,2.8,54.4,0.002324],[80,2.8,74.4,0.004347],[100,3.5,93,0.006793],[120,3.5,113,0.01003],[140,5,130,0.01327],[160,5.5,149,0.01744],[180,6,168,0.02217],[200,7,186,0.02717],[220,8,204,0.03269],[240,9,222,0.03871],[260,10,240,0.04524]],"etq":["OD 6 mm · t 0.8 mm","OD 6 mm · t 1 mm","OD 8 mm · t 1 mm","OD 8 mm · t 1.2 mm","OD 15 mm · t 1.2 mm","OD 15 mm · t 1.5 mm","OD 20 mm · t 1.2 mm","OD 20 mm · t 1.5 mm","OD 25 mm · t 1.5 mm","OD 25 mm · t 2 mm","OD 32 mm · t 1.5 mm","OD 32 mm · t 2 mm","OD 40 mm · t 1.5 mm","OD 40 mm · t 2 mm","OD 50 mm · t 1.5 mm","OD 50 mm · t 2 mm","OD 60 mm · t 2 mm","OD 60 mm · t 2.8 mm","OD 80 mm · t 2.8 mm","OD 100 mm · t 3.5 mm","OD 120 mm · t 3.5 mm","OD 140 mm · t 5 mm","OD 160 mm · t 5.5 mm","OD 180 mm · t 6 mm","OD 200 mm · t 7 mm","OD 220 mm · t 8 mm","OD 240 mm · t 9 mm","OD 260 mm · t 10 mm"],"tub":[2,0.001]},"Tubo G3 (con presión)":{"cat":"Tuberías","cols":["Diámetro exterior OD (mm)","Espesor de pared t (mm)","Diámetro interior ID (mm)","Área de flujo A (m²)","Clasificación de presión p (bar)"],"filas":[[16,1.5,13,0.0001327,16],[20,1.5,17,0.000227,16],[25,1.9,21.2,0.000353,16],[32,2.4,27.2,0.0005811,16],[40,3,34,0.0009079,16],[50,2.4,45.2,0.001605,10],[50,3.7,42.6,0.001425,16],[63,3,57,0.002552,10],[63,4.7,53.6,0.002256,16],[75,3.6,67.8,0.00361,10],[75,5.6,63.8,0.003197,16],[90,2.8,84.4,0.005595,6],[90,4.3,81.4,0.005204,10],[90,6.7,76.6,0.004608,16],[125,3.1,118.8,0.01108,6],[125,4.8,115.4,0.01046,10],[125,7.4,110.2,0.009538,16],[160,4,152,0.01815,6],[160,6.2,147.6,0.01711,10],[160,9.5,141,0.01561,16],[200,4.9,190.2,0.02841,6],[200,7.7,184.6,0.02676,10],[200,11.9,176.2,0.02438,16],[250,6.2,237.6,0.04434,6],[250,9.6,230.8,0.04184,10],[250,14.8,220.4,0.03815,16],[400,9.8,380.4,0.1137,6],[500,12.3,475.4,0.1775,6]],"etq":["OD 16 mm · t 1.5 mm · 16 bar","OD 20 mm · t 1.5 mm · 16 bar","OD 25 mm · t 1.9 mm · 16 bar","OD 32 mm · t 2.4 mm · 16 bar","OD 40 mm · t 3 mm · 16 bar","OD 50 mm · t 2.4 mm · 10 bar","OD 50 mm · t 3.7 mm · 16 bar","OD 63 mm · t 3 mm · 10 bar","OD 63 mm · t 4.7 mm · 16 bar","OD 75 mm · t 3.6 mm · 10 bar","OD 75 mm · t 5.6 mm · 16 bar","OD 90 mm · t 2.8 mm · 6 bar","OD 90 mm · t 4.3 mm · 10 bar","OD 90 mm · t 6.7 mm · 16 bar","OD 125 mm · t 3.1 mm · 6 bar","OD 125 mm · t 4.8 mm · 10 bar","OD 125 mm · t 7.4 mm · 16 bar","OD 160 mm · t 4 mm · 6 bar","OD 160 mm · t 6.2 mm · 10 bar","OD 160 mm · t 9.5 mm · 16 bar","OD 200 mm · t 4.9 mm · 6 bar","OD 200 mm · t 7.7 mm · 10 bar","OD 200 mm · t 11.9 mm · 16 bar","OD 250 mm · t 6.2 mm · 6 bar","OD 250 mm · t 9.6 mm · 10 bar","OD 250 mm · t 14.8 mm · 16 bar","OD 400 mm · t 9.8 mm · 6 bar","OD 500 mm · t 12.3 mm · 6 bar"],"tub":[2,0.001]},"Cobre tipo K":{"cat":"Tuberías","cols":["Tamaño nominal (in)","Diámetro Exterior (in)","Diámetro Exterior (mm)","Espesor pared (in)","Espesor pared (mm)","Diámetro Interior (in)","Diámetro Interior (ft)","Diámetro Interior (mm)","Área de Flujo (ft²)","Área de Flujo (m²)"],"filas":[[0.125,0.25,6.35,0.035,0.889,0.18,0.015,4.572,0.0001767,1.642e-05],[0.25,0.375,9.53,0.049,1.245,0.277,0.023,7.036,0.0004185,3.888e-05],[0.375,0.5,12.7,0.049,1.245,0.402,0.0335,10.21,0.0008814,8.189e-05],[0.5,0.625,15.88,0.049,1.245,0.527,0.0439,13.39,0.001515,0.0001407],[0.625,0.75,19.05,0.049,1.245,0.652,0.0543,16.56,0.002319,0.0002154],[0.75,0.875,22.23,0.065,1.651,0.745,0.0621,18.92,0.003027,0.0002812],[1,1.125,28.58,0.065,1.651,0.995,0.0829,25.27,0.0054,0.0005017],[1.25,1.375,34.93,0.065,1.651,1.245,0.1037,31.62,0.008454,0.0007854],[1.5,1.625,41.28,0.072,1.829,1.481,0.1234,37.62,0.01196,0.001111],[2,2.125,53.98,0.083,2.108,1.959,0.1632,49.76,0.02093,0.001945],[2.5,2.625,66.68,0.095,2.413,2.435,0.2029,61.85,0.03234,0.003004],[3,3.125,79.38,0.109,2.769,2.907,0.2423,73.84,0.04609,0.004282],[3.5,3.625,92.08,0.12,3.048,3.385,0.2821,85.98,0.06249,0.005806],[4,4.125,104.8,0.134,3.404,3.857,0.3214,97.97,0.08114,0.007538],[5,5.125,130.2,0.16,4.064,4.805,0.4004,122,0.1259,0.0117],[6,6.125,155.6,0.192,4.877,5.741,0.4784,145.8,0.1798,0.0167],[8,8.125,206.4,0.271,6.883,7.583,0.6319,192.6,0.3136,0.02914],[10,10.125,257.2,0.338,8.585,9.449,0.7874,240,0.487,0.04524],[12,12.125,308,0.405,10.287,11.315,0.9429,287.4,0.6983,0.06487]],"etq":["1/8\" (OD 6.35 mm)","1/4\" (OD 9.53 mm)","3/8\" (OD 12.7 mm)","1/2\" (OD 15.88 mm)","0.625\" (OD 19.05 mm)","3/4\" (OD 22.23 mm)","1\" (OD 28.58 mm)","1 1/4\" (OD 34.93 mm)","1 1/2\" (OD 41.28 mm)","2\" (OD 53.98 mm)","2 1/2\" (OD 66.68 mm)","3\" (OD 79.38 mm)","3 1/2\" (OD 92.08 mm)","4\" (OD 104.8 mm)","5\" (OD 130.2 mm)","6\" (OD 155.6 mm)","8\" (OD 206.4 mm)","10\" (OD 257.2 mm)","12\" (OD 308 mm)"],"tub":[5,0.0254]},"Hierro dúctil":{"cat":"Tuberías","cols":["Tamaño nominal (in)","Diámetro Exterior (in)","Diámetro Exterior (mm)","Espesor pared (in)","Espesor pared (mm)","Diámetro Interior (in)","Diámetro Interior (ft)","Diámetro Interior (mm)","Área de Flujo (ft²)","Área de Flujo (m²)"],"filas":[[3,3.96,100.6,0.32,8.13,3.32,0.277,84.3,0.0601,0.005585],[4,4.8,121.9,0.315,8,4.17,0.348,105.9,0.0948,0.008816],[6,6.9,175.3,0.315,8,6.27,0.523,159.3,0.2144,0.01993],[8,9.05,229.9,0.315,8,8.42,0.702,213.9,0.3867,0.03594],[10,11.1,281.9,0.325,8.255,10.45,0.871,265.4,0.5956,0.05535],[12,13.2,355.3,0.345,8.763,12.51,1.043,317.8,0.8536,0.07933],[14,15.3,388.6,0.375,9.525,14.55,1.213,369.6,1.155,0.1073],[16,17.4,442,0.395,10.033,16.61,1.384,421.9,1.505,0.1398],[18,19.5,495.3,0.405,10.287,18.69,1.558,474.7,1.905,0.1771],[20,21.6,548.6,0.425,10.795,20.75,1.729,527.1,2.348,0.2182],[24,25.8,655.3,0.425,10.795,24.95,2.079,633.7,3.395,0.3155],[30,32,812.8,0.465,11.811,31.07,2.589,789.2,5.265,0.4893],[36,38.3,972.8,0.505,12.827,37.29,3.108,947.2,7.584,0.7049],[42,44.5,1130.3,0.535,13.589,43.43,3.619,1103.1,10.287,0.956],[48,50.8,1290.3,0.585,14.859,49.63,4.136,1260.6,13.434,1.2485]],"etq":["3\" (OD 100.6 mm)","4\" (OD 121.9 mm)","6\" (OD 175.3 mm)","8\" (OD 229.9 mm)","10\" (OD 281.9 mm)","12\" (OD 355.3 mm)","14\" (OD 388.6 mm)","16\" (OD 442 mm)","18\" (OD 495.3 mm)","20\" (OD 548.6 mm)","24\" (OD 655.3 mm)","30\" (OD 812.8 mm)","36\" (OD 972.8 mm)","42\" (OD 1130.3 mm)","48\" (OD 1290.3 mm)"],"tub":[5,0.0254]},"Propiedades del agua (SI)":{"cat":"Agua y fluidos","cols":["Temperatura (°C)","Peso específico γ (kN/m³)","Densidad ρ (kg/m³)","Viscosidad dinámica η (Pa·s)","Viscosidad cinemática ν (m²/s)"],"filas":[[0,9.81,1000,0.00175,1.75e-06],[5,9.81,1000,0.00152,1.52e-06],[10,9.81,1000,0.0013,1.3e-06],[15,9.81,1000,0.00115,1.15e-06],[20,9.79,998,0.00102,1.02e-06],[25,9.78,997,0.000891,8.94e-07],[30,9.77,996,0.0008,8.03e-07],[35,9.75,994,0.000718,7.22e-07],[40,9.73,992,0.000651,6.56e-07],[45,9.71,990,0.000594,6e-07],[50,9.69,988,0.000541,5.48e-07],[55,9.67,986,0.000498,5.05e-07],[60,9.65,984,0.00046,4.67e-07],[65,9.62,981,0.000431,4.39e-07],[70,9.59,978,0.000402,4.11e-07],[75,9.56,975,0.000373,3.83e-07],[80,9.53,971,0.00035,3.6e-07],[85,9.5,968,0.00033,3.41e-07],[90,9.47,965,0.000311,3.22e-07],[95,9.44,962,0.000292,3.04e-07],[100,9.4,958,0.000282,2.94e-07]],"etq":["T = 0 °C","T = 5 °C","T = 10 °C","T = 15 °C","T = 20 °C","T = 25 °C","T = 30 °C","T = 35 °C","T = 40 °C","T = 45 °C","T = 50 °C","T = 55 °C","T = 60 °C","T = 65 °C","T = 70 °C","T = 75 °C","T = 80 °C","T = 85 °C","T = 90 °C","T = 95 °C","T = 100 °C"],"interp":["Temperatura (°C)"]},"Propiedades del agua (SE)":{"cat":"Agua y fluidos","cols":["Temperatura (°F)","Peso específico γ (lb/ft³)","Densidad ρ (slug/ft³)","Viscosidad dinámica η (lb·s/ft²)","Viscosidad cinemática ν (ft²/s)"],"filas":[[32,62.4,1.94,3.66e-05,1.89e-05],[40,62.4,1.94,3.23e-05,1.67e-05],[50,62.4,1.94,2.72e-05,1.4e-05],[60,62.4,1.94,2.35e-05,1.21e-05],[70,62.3,1.94,2.04e-05,1.05e-05],[80,62.2,1.93,1.77e-05,9.15e-06],[90,62.1,1.93,1.6e-05,8.29e-06],[100,62,1.93,1.42e-05,7.37e-06],[110,61.9,1.92,1.26e-05,6.55e-06],[120,61.7,1.92,1.14e-05,5.94e-06],[130,61.5,1.91,1.05e-05,5.49e-06],[140,61.4,1.91,9.6e-06,5.03e-06],[150,61.2,1.9,8.9e-06,4.68e-06],[160,61,1.9,8.3e-06,4.38e-06],[170,60.8,1.89,7.7e-06,4.07e-06],[180,60.6,1.88,7.23e-06,3.84e-06],[190,60.4,1.88,6.8e-06,3.62e-06],[200,60.1,1.87,6.25e-06,3.35e-06],[212,59.8,1.86,5.89e-06,3.17e-06]],"etq":["T = 32 °F","T = 40 °F","T = 50 °F","T = 60 °F","T = 70 °F","T = 80 °F","T = 90 °F","T = 100 °F","T = 110 °F","T = 120 °F","T = 130 °F","T = 140 °F","T = 150 °F","T = 160 °F","T = 170 °F","T = 180 °F","T = 190 °F","T = 200 °F","T = 212 °F"],"interp":["Temperatura (°F)"]},"Fluidos comunes (SI)":{"cat":"Agua y fluidos","cols":["Fluido","Gravedad específica sg","Peso específico γ (kN/m³)","Densidad ρ (kg/m³)","Viscosidad dinámica η (Pa·s)","Viscosidad cinemática v (m²/s)"],"filas":[["Acetona",0.787,7.72,787,0.000316,4.02e-07],["Alcohol etílico",0.787,7.72,787,0.001,1.27e-06],["Alcohol metílico",0.789,7.74,789,0.00056,7.1e-07],["Alcohol propílico",0.802,7.87,802,0.00192,2.39e-06],["Amoniaco (25%)",0.91,8.93,910,"—","—"],["Benceno",0.88,8.59,876,0.000603,6.88e-07],["Tetracloruro de carbono",1.59,15.6,1590,0.00091,5.72e-07],["Aceite de ricino",0.96,9.42,960,0.651,0.000678],["Etilenglicol",1.1,10.79,1100,0.0162,1.47e-05],["Gasolina",0.68,6.67,680,0.000287,4.22e-07],["Glicerina",1.258,12.34,1258,0.96,0.000763],["Queroseno",0.823,8.07,823,0.00164,1.99e-06],["Aceite de linaza",0.93,9.12,930,0.0331,3.56e-05],["Mercurio",13.54,132.81,13540,0.00153,1.13e-07],["Propano",0.495,4.86,495,0.00011,2.22e-07],["Agua de mar",1.03,10.1,1030,0.00103,1e-06],["Trementina",0.87,8.53,870,0.00137,1.57e-06],["Aceite combustible medio",0.852,8.36,852,0.00299,3.51e-06],["Aceite combustible pesado",0.906,8.89,906,0.107,0.000118]],"etq":["Acetona","Alcohol etílico","Alcohol metílico","Alcohol propílico","Amoniaco (25%)","Benceno","Tetracloruro de carbono","Aceite de ricino","Etilenglicol","Gasolina","Glicerina","Queroseno","Aceite de linaza","Mercurio","Propano","Agua de mar","Trementina","Aceite combustible medio","Aceite combustible pesado"]},"Fluidos comunes (SE)":{"cat":"Agua y fluidos","cols":["Fluidos","sg","γ (lb/ft³)","ρ (slugs/ft³)","η (lb·s/ft²)","ν (ft²/s)"],"filas":[["Acetona",0.787,48.98,1.53,6.6e-06,4.31e-06],["Alcohol etílico",0.787,49.01,1.53,2.1e-05,1.37e-05],["Alcohol metílico",0.789,49.1,1.53,1.17e-05,7.65e-06],["Alcohol propílico",0.802,49.94,1.56,4.01e-05,2.57e-05],["Amoniaco acuoso (25%)",0.91,56.78,1.77,"—","—"],["Benceno",0.876,54.55,1.7,1.26e-05,7.41e-06],["Tetracloruro de carbono",1.59,98.91,3.08,1.9e-05,6.17e-06],["Aceite de ricino",0.96,59.69,1.86,0.0136,0.00731],["Etilenglicol",1.1,68.47,2.13,0.000338,0.000159],["Gasolina",0.68,42.4,1.32,6e-06,4.55e-06],["Glicerina",1.258,78.5,2.44,0.02,0.0082],["Queroseno",0.823,51.2,1.6,3.43e-05,2.14e-05],["Aceite de linaza",0.93,58,1.8,0.000691,0.000384],["Mercurio",13.54,844.9,26.26,3.2e-05,1.22e-06],["Propano",0.495,30.81,0.96,2.3e-06,2.4e-06],["Agua de mar",1.03,64,2,2.15e-05,1.08e-05],["Trementina",0.87,54.2,1.69,2.87e-05,1.7e-05],["Aceite combustible (medio)",0.852,53.16,1.65,6.25e-05,3.79e-05],["Aceite combustible (pesado)",0.906,56.53,1.76,0.00224,0.00127]],"etq":["Acetona","Alcohol etílico","Alcohol metílico","Alcohol propílico","Amoniaco acuoso (25%)","Benceno","Tetracloruro de carbono","Aceite de ricino","Etilenglicol","Gasolina","Glicerina","Queroseno","Aceite de linaza","Mercurio","Propano","Agua de mar","Trementina","Aceite combustible (medio)","Aceite combustible (pesado)"]},"Rugosidad ε por material":{"cat":"Rugosidad y fT","cols":["Material","Rugosidad ε (m)","Rugosidad ε (ft)"],"filas":[["Vidrio",0.0,0.0],["Plástico",3e-07,1e-06],["Tubo estirado; cobre, latón, acero",1.5e-06,5e-06],["Acero, comercial o soldado",4.6e-05,0.00015],["Hierro galvanizado",0.00015,0.0005],["Hierro dúctil — revestido",0.00012,0.0004],["Hierro dúctil — sin revestir",0.00024,0.0008],["Concreto, bien hecho",0.00012,0.0004],["Acero remachado",0.0018,0.006]],"etq":["Vidrio","Plástico","Tubo estirado; cobre, latón, acero","Acero, comercial o soldado","Hierro galvanizado","Hierro dúctil — revestido","Hierro dúctil — sin revestir","Concreto, bien hecho","Acero remachado"]},"Factor de fricción fT":{"cat":"Rugosidad y fT","cols":["Tamaño nominal de la tubería (in)","Factor de fricción fT"],"filas":[[0.5,0.026],[0.75,0.024],[1,0.022],[1.25,0.021],[1.5,0.02],[2,0.019],[2.5,0.018],["3 a 3 1/2",0.017],[4,0.016],["5 y 6",0.015],[8,0.014],["10 a 14",0.013],["16 a 22",0.012],["24 a 36",0.011]],"etq":["1/2\"","3/4\"","1\"","1 1/4\"","1 1/2\"","2\"","2 1/2\"","3 a 3 1/2\"","4\"","5 y 6\"","8\"","10 a 14\"","16 a 22\"","24 a 36\""]},"Presión de vapor del agua (SI)":{"cat":"Presión de vapor","cols":["Temperatura (°C)","Presión de vapor p_vp (kPa abs)","Peso específico γ (kN/m³)","Carga de vapor h_vp = p_vp/γ (m)"],"filas":[[0,0.6105,9.806,0.06226],[5,0.8722,9.807,0.08894],[10,1.228,9.804,0.1253],[20,2.338,9.789,0.2388],[30,4.243,9.765,0.4345],[40,7.376,9.731,0.758],[50,12.33,9.69,1.272],[60,19.92,9.642,2.066],[70,31.16,9.589,3.25],[80,47.34,9.53,4.967],[90,70.1,9.467,7.405],[100,101.3,9.399,10.78]],"etq":["T = 0 °C","T = 5 °C","T = 10 °C","T = 20 °C","T = 30 °C","T = 40 °C","T = 50 °C","T = 60 °C","T = 70 °C","T = 80 °C","T = 90 °C","T = 100 °C"],"interp":["Temperatura (°C)"]},"Presión de vapor del agua (SE)":{"cat":"Presión de vapor","cols":["Temperatura (°F)","Presión de vapor p_vp (psia)","Peso específico γ (lb/ft³)","Carga de vapor h_vp = p_vp/γ (ft)"],"filas":[[32,0.08854,62.42,0.2043],[40,0.1217,62.43,0.2807],[50,0.1781,62.41,0.4109],[60,0.2563,62.37,0.5917],[70,0.3631,62.3,0.8393],[80,0.5069,62.22,1.173],[90,0.6979,62.11,1.618],[100,0.9493,62.0,2.205],[120,1.692,61.71,3.948],[140,2.888,61.38,6.775],[160,4.736,61.0,11.18],[180,7.507,61.58,17.55],[200,11.52,60.12,27.59],[212,14.69,59.83,35.36]],"etq":["T = 32 °F","T = 40 °F","T = 50 °F","T = 60 °F","T = 70 °F","T = 80 °F","T = 90 °F","T = 100 °F","T = 120 °F","T = 140 °F","T = 160 °F","T = 180 °F","T = 200 °F","T = 212 °F"],"interp":["Temperatura (°F)"]},"Codos y tees (K)":{"cat":"Accesorios y K","cols":["Tipo de accesorio","Factor (× fT)","Coeficiente K"],"filas":[["Codo de 90°",30,"30 fT"],["Codo de 90° y radio largo",20,"20 fT"],["Codo de 45°",16,"16 fT"],["Codo de 90° para calle",50,"50 fT"],["Codo de 45° para calle",26,"26 fT"],["Codo de retorno",50,"50 fT"],["Te - flujo por la línea principal",20,"20 fT"],["Te - flujo por la ramificación",60,"60 fT"]],"etq":["Codo de 90°","Codo de 90° y radio largo","Codo de 45°","Codo de 90° para calle","Codo de 45° para calle","Codo de retorno","Te - flujo por la línea principal","Te - flujo por la ramificación"]},"Entradas de tubería (K)":{"cat":"Accesorios y K","cols":["Tipo de Entrada","Coeficiente K"],"filas":[["Tubería que se proyecta hacia el interior",0.78],["Entrada con bordes cuadrados",0.5],["Entrada achaflanada",0.25],["Entrada redondeada (r/D2 = 0)",0.5],["Entrada redondeada (r/D2 = 0.02)",0.28],["Entrada redondeada (r/D2 = 0.04)",0.24],["Entrada redondeada (r/D2 = 0.06)",0.15],["Entrada redondeada (r/D2 = 0.10)",0.09],["Entrada redondeada (r/D2 > 0.15)",0.04]],"etq":["Tubería que se proyecta hacia el interior","Entrada con bordes cuadrados","Entrada achaflanada","Entrada redondeada (r/D2 = 0)","Entrada redondeada (r/D2 = 0.02)","Entrada redondeada (r/D2 = 0.04)","Entrada redondeada (r/D2 = 0.06)","Entrada redondeada (r/D2 = 0.10)","Entrada redondeada (r/D2 > 0.15)"]},"Accesorios (Le/D)":{"cat":"Accesorios y K","cols":["Tipo de accesorio","Le/D"],"filas":[["Válvula de globo — totalmente abierta",340],["Válvula de ángulo — totalmente abierta",150],["Válvula de compuerta — totalmente abierta",8],["Válvula de compuerta — abierta ¾",35],["Válvula de compuerta — abierta ½",160],["Válvula de compuerta — abierta ¼",900],["Válvula de retención — tipo oscilante",100],["Válvula de retención — tipo bola",150],["Válvula de mariposa — totalmente abierta, 2–8 in",45],["Válvula de mariposa — totalmente abierta, 10–14 in",35],["Válvula de mariposa — totalmente abierta, 16–24 in",25],["Válvula de pie — tipo disco de vástago",420],["Válvula de pie — tipo disco de bisagras",75],["Codo estándar de 90°",30],["Codo de 90° y radio largo",20],["Codo de 90° para calle",50],["Codo estándar de 45°",16],["Codo de 45° para calle",26],["Doblez de retorno cerrado",50],["Te estándar — con flujo por la línea principal",20],["Te estándar — con flujo por la ramificación",60]],"etq":["Válvula de globo — totalmente abierta","Válvula de ángulo — totalmente abierta","Válvula de compuerta — totalmente abierta","Válvula de compuerta — abierta ¾","Válvula de compuerta — abierta ½","Válvula de compuerta — abierta ¼","Válvula de retención — tipo oscilante","Válvula de retención — tipo bola","Válvula de mariposa — totalmente abierta, 2–8 in","Válvula de mariposa — totalmente abierta, 10–14 in","Válvula de mariposa — totalmente abierta, 16–24 in","Válvula de pie — tipo disco de vástago","Válvula de pie — tipo disco de bisagras","Codo estándar de 90°","Codo de 90° y radio largo","Codo de 90° para calle","Codo estándar de 45°","Codo de 45° para calle","Doblez de retorno cerrado","Te estándar — con flujo por la línea principal","Te estándar — con flujo por la ramificación"]},"Ampliación súbita (SE)":{"cat":"Cambios de sección","cols":["D2/D1","0.6 m/s (2 ft/s)","1.2 m/s (4 ft/s)","3 m/s (10 ft/s)","4.5 m/s (15 ft/s)","6 m/s (20 ft/s)","9 m/s (30 ft/s)","12 m/s (40 ft/s)"],"filas":[[1,0,0,0,0,0,0,0],[1.2,0.11,0.1,0.09,0.09,0.09,0.09,0.08],[1.4,0.26,0.25,0.23,0.22,0.22,0.21,0.2],[1.6,0.4,0.38,0.35,0.34,0.33,0.32,0.32],[1.8,0.51,0.48,0.45,0.43,0.42,0.41,0.4],[2,0.6,0.56,0.52,0.51,0.5,0.48,0.47],[2.5,0.74,0.7,0.65,0.63,0.62,0.6,0.58],[3,0.83,0.78,0.73,0.7,0.69,0.67,0.65],[4,0.92,0.87,0.8,0.78,0.76,0.74,0.72],[5,0.96,0.91,0.84,0.82,0.8,0.77,0.75],[10,1,0.96,0.89,0.86,0.84,0.82,0.8],["∞",1,0.98,0.91,0.88,0.86,0.83,0.81]],"etq":["D2/D1 = 1","D2/D1 = 1.2","D2/D1 = 1.4","D2/D1 = 1.6","D2/D1 = 1.8","D2/D1 = 2","D2/D1 = 2.5","D2/D1 = 3","D2/D1 = 4","D2/D1 = 5","D2/D1 = 10","D2/D1 = ∞"],"interp":["D2/D1","Velocidad (m/s)"]},"Ampliación súbita (SI)":{"cat":"Cambios de sección","cols":["D2/D1","0.5 m/s","1 m/s","2 m/s","3 m/s","4 m/s","5 m/s","6 m/s","7 m/s","8 m/s","9 m/s","10 m/s"],"filas":[[1.2,0.11,0.1,0.09,0.09,0.09,0.09,0.09,0.09,0.09,0.09,0.09],[1.4,0.26,0.26,0.24,0.23,0.23,0.22,0.22,0.22,0.21,0.21,0.21],[1.6,0.4,0.39,0.36,0.35,0.35,0.34,0.33,0.33,0.32,0.32,0.32],[1.8,0.51,0.49,0.46,0.45,0.44,0.43,0.42,0.42,0.41,0.41,0.41],[2,0.6,0.58,0.54,0.52,0.52,0.51,0.5,0.5,0.49,0.48,0.48],[2.5,0.74,0.72,0.67,0.65,0.64,0.63,0.62,0.62,0.61,0.6,0.59],[3,0.84,0.8,0.75,0.73,0.71,0.7,0.69,0.68,0.67,0.67,0.66],[4,0.93,0.89,0.83,0.8,0.79,0.77,0.76,0.75,0.74,0.74,0.73],[5,0.97,0.93,0.87,0.84,0.83,0.81,0.8,0.79,0.78,0.77,0.76],[10,1,0.98,0.92,0.89,0.87,0.85,0.84,0.83,0.82,0.82,0.81],["∞",1,1,0.94,0.91,0.89,0.87,0.86,0.85,0.84,0.83,0.82]],"etq":["D2/D1 = 1.2","D2/D1 = 1.4","D2/D1 = 1.6","D2/D1 = 1.8","D2/D1 = 2","D2/D1 = 2.5","D2/D1 = 3","D2/D1 = 4","D2/D1 = 5","D2/D1 = 10","D2/D1 = ∞"],"interp":["D2/D1","Velocidad (m/s)"]},"Ampliación gradual":{"cat":"Cambios de sección","cols":["D2/D1","2°","6°","10°","15°","20°","25°","30°","35°","40°","45°","50°","60°"],"filas":[[1.1,0.01,0.01,0.03,0.05,0.1,0.13,0.16,0.18,0.19,0.2,0.21,0.23],[1.2,0.02,0.02,0.04,0.09,0.16,0.21,0.25,0.29,0.31,0.33,0.35,0.37],[1.4,0.02,0.03,0.06,0.12,0.23,0.3,0.36,0.41,0.44,0.47,0.5,0.53],[1.6,0.03,0.04,0.07,0.14,0.26,0.35,0.42,0.47,0.51,0.54,0.57,0.61],[1.8,0.03,0.04,0.07,0.15,0.28,0.37,0.44,0.5,0.54,0.58,0.61,0.65],[2,0.03,0.04,0.07,0.16,0.29,0.38,0.46,0.52,0.56,0.6,0.63,0.68],[2.5,0.03,0.04,0.08,0.16,0.3,0.39,0.48,0.54,0.58,0.62,0.65,0.7],[3,0.03,0.04,0.08,0.16,0.31,0.4,0.48,0.55,0.59,0.63,0.66,0.71],["∞",0.03,0.05,0.08,0.16,0.31,0.4,0.49,0.56,0.6,0.64,0.67,0.72]],"etq":["D2/D1 = 1.1","D2/D1 = 1.2","D2/D1 = 1.4","D2/D1 = 1.6","D2/D1 = 1.8","D2/D1 = 2","D2/D1 = 2.5","D2/D1 = 3","D2/D1 = ∞"],"interp":["D2/D1","Ángulo (°)"]},"Contracción súbita (SE)":{"cat":"Cambios de sección","cols":["D1/D2","0.6 m/s (2 ft/s)","1.2 m/s (4 ft/s)","1.8 m/s (6 ft/s)","2.4 m/s (8 ft/s)","3 m/s (10 ft/s)","4.5 m/s (15 ft/s)","6 m/s (20 ft/s)","9 m/s (30 ft/s)","12 m/s (40 ft/s)"],"filas":[[1,0,0,0,0,0,0,0,0,0],[1.1,0.03,0.04,0.04,0.04,0.04,0.05,0.05,0.05,0.06],[1.2,0.07,0.07,0.07,0.07,0.08,0.08,0.09,0.1,0.11],[1.4,0.17,0.17,0.17,0.17,0.18,0.18,0.18,0.19,0.2],[1.6,0.26,0.26,0.26,0.26,0.27,0.27,0.27,0.28,0.29],[1.8,0.34,0.34,0.34,0.34,0.35,0.35,0.35,0.36,0.37],[2,0.38,0.37,0.37,0.36,0.36,0.37,0.37,0.38,0.39],[2.2,0.4,0.4,0.39,0.39,0.38,0.37,0.38,0.39,0.4],[2.5,0.42,0.42,0.41,0.4,0.4,0.38,0.37,0.38,0.41],[3,0.44,0.44,0.43,0.42,0.42,0.4,0.39,0.36,0.33],[4,0.47,0.46,0.45,0.45,0.44,0.42,0.41,0.37,0.34],[5,0.48,0.47,0.47,0.46,0.45,0.44,0.42,0.38,0.35],[10,0.49,0.48,0.48,0.47,0.46,0.45,0.43,0.4,0.36],["∞",0.49,0.48,0.48,0.47,0.47,0.45,0.44,0.41,0.38]],"etq":["D1/D2 = 1","D1/D2 = 1.1","D1/D2 = 1.2","D1/D2 = 1.4","D1/D2 = 1.6","D1/D2 = 1.8","D1/D2 = 2","D1/D2 = 2.2","D1/D2 = 2.5","D1/D2 = 3","D1/D2 = 4","D1/D2 = 5","D1/D2 = 10","D1/D2 = ∞"],"interp":["D1/D2","Velocidad (m/s)"]},"Contracción súbita (SI)":{"cat":"Cambios de sección","cols":["D1/D2","0.5 m/s","1 m/s","2 m/s","3 m/s","4 m/s","5 m/s","6 m/s","7 m/s","8 m/s","9 m/s","10 m/s"],"filas":[[1.1,0.03,0.04,0.04,0.04,0.04,0.05,0.05,0.05,0.05,0.06,0.06],[1.2,0.07,0.07,0.07,0.08,0.08,0.09,0.09,0.1,0.1,0.1,0.1],[1.4,0.17,0.17,0.17,0.18,0.18,0.18,0.19,0.19,0.19,0.19,0.19],[1.6,0.26,0.26,0.26,0.26,0.27,0.27,0.27,0.28,0.28,0.28,0.28],[1.8,0.34,0.34,0.34,0.34,0.35,0.35,0.35,0.36,0.36,0.36,0.36],[2,0.38,0.38,0.37,0.36,0.35,0.34,0.33,0.33,0.32,0.31,0.31],[2.2,0.4,0.4,0.39,0.38,0.37,0.36,0.35,0.34,0.33,0.32,0.32],[2.5,0.42,0.42,0.41,0.4,0.39,0.38,0.37,0.36,0.35,0.34,0.34],[3,0.44,0.44,0.43,0.42,0.41,0.4,0.39,0.38,0.37,0.36,0.36],[4,0.47,0.46,0.45,0.44,0.43,0.42,0.41,0.4,0.38,0.37,0.37],[5,0.48,0.48,0.46,0.45,0.44,0.42,0.41,0.39,0.38,0.37,0.37],[10,0.49,0.48,0.47,0.46,0.46,0.44,0.43,0.42,0.41,0.39,0.39],["∞",0.49,0.49,0.47,0.47,0.46,0.45,0.44,0.43,0.42,0.41,0.41]],"etq":["D1/D2 = 1.1","D1/D2 = 1.2","D1/D2 = 1.4","D1/D2 = 1.6","D1/D2 = 1.8","D1/D2 = 2","D1/D2 = 2.2","D1/D2 = 2.5","D1/D2 = 3","D1/D2 = 4","D1/D2 = 5","D1/D2 = 10","D1/D2 = ∞"],"interp":["D1/D2","Velocidad (m/s)"]},"Factores de conversión":{"cat":"Conversiones","cols":["Multiplíquese","Por","Para obtener"],"filas":[["Pulgadas (in)",0.08333,"Pie (ft)"],["metros",3.2808,"Pie (ft)"],["libras/Pulg² (psi)",144,"libras/Pie²  (psf)"],["atmósferas",101325,"pascal"],["atmósferas",101.325,"kilopascal"],["bar",2088.56,"libras/Pie²"],["Gal/min",0.002228,"Pie³/seg"],["Gal/hora",3.7133e-05,"Pie³/seg"],["Litros/seg",0.001,"metros³/seg"],["Litros/min",1.6667e-05,"metros³/seg"],["Litros/hora",2.777e-07,"metros³/seg"],["Libras - pie/seg",0.0018181818181818182,"hp(US)"],["hp(US)",745.7359,"Joules/seg (W)"],["Joules/seg (W)",0.001341,"hp(US)"],["mm2",1e-06,"m2"]],"etq":["Pulgadas (in) → Pie (ft)","metros → Pie (ft)","libras/Pulg² (psi) → libras/Pie²  (psf)","atmósferas → pascal","atmósferas → kilopascal","bar → libras/Pie²","Gal/min → Pie³/seg","Gal/hora → Pie³/seg","Litros/seg → metros³/seg","Litros/min → metros³/seg","Litros/hora → metros³/seg","Libras - pie/seg → hp(US)","hp(US) → Joules/seg (W)","Joules/seg (W) → hp(US)","mm2 → m2"]}},"order":["Acero comercial Cédula 40","Acero comercial Cédula 80","Tubo G1 (OD y espesor)","Tubo G2 (OD, t, ID)","Tubo G3 (con presión)","Cobre tipo K","Hierro dúctil","Propiedades del agua (SI)","Propiedades del agua (SE)","Fluidos comunes (SI)","Fluidos comunes (SE)","Rugosidad ε por material","Factor de fricción fT","Presión de vapor del agua (SI)","Presión de vapor del agua (SE)","Codos y tees (K)","Entradas de tubería (K)","Accesorios (Le/D)","Ampliación súbita (SE)","Ampliación súbita (SI)","Ampliación gradual","Contracción súbita (SE)","Contracción súbita (SI)","Factores de conversión"]};
const T = DATA.T, ORDER = DATA.order;
const CATS = [...new Set(ORDER.map(n => T[n].cat))];
const CONV = 'Factores de conversión';
const $ = s => root && root.querySelector(s);
let root = null, st = { cat: CATS[0], tab: '', row: 0 }, convVal = '';

/* ---------- utilidades ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻' };
function g(x, p = 4) {
  if (!isFinite(x)) return '—'; if (x === 0) return '0';
  const r = Number(x.toPrecision(p)), a = Math.abs(r);
  if (a < 1e-3 || a >= 1e7) { const [m, e] = r.toExponential().split('e'); return m + '×10' + String(+e).split('').map(c => SUP[c]).join(''); }
  return String(r);
}
const fmt = v => typeof v === 'string' ? v : g(v, 10);
const opts = (a, sel) => a.map(([v, t]) => `<option value="${esc(v)}"${String(v) === String(sel) ? ' selected' : ''}>${esc(t)}</option>`).join('');
const fld = (l, i) => `<label class="f"><span>${l}</span>${i}</label>`;
function num(s) { const x = parseFloat(String(s).replace(',', '.')); if (!isFinite(x) || String(s).trim() === '') throw new Error('Ingrese un número válido en todos los campos.'); return x; }
function lin(x, xs, ys) {
  if (!(xs[0] <= x && x <= xs[xs.length - 1])) throw new Error('El valor está fuera del rango de la tabla.');
  for (let i = 0; i < xs.length - 1; i++) if (x <= xs[i + 1]) return ys[i] + (x - xs[i]) / (xs[i + 1] - xs[i]) * (ys[i + 1] - ys[i]);
  return ys[ys.length - 1];
}
function interp1d(t, x) { const f = t.filas; return t.cols.slice(1).map((_, k) => { const j = k + 1; return typeof f[0][j] === 'number' ? lin(x, f.map(r => r[0]), f.map(r => r[j])) : null; }); }
function interp2d(t, r, c) { const f = t.filas.filter(x => typeof x[0] === 'number'), cs = t.cols.slice(1).map(parseFloat); return lin(r, f.map(x => x[0]), f.map(x => lin(c, cs, x.slice(1)))); }
async function copiar(x) { try { await navigator.clipboard.writeText(x); } catch (_) { const t = document.createElement('textarea'); t.value = x; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (_) {} t.remove(); } }


/* ---------- favoritos (traslado del programa Tuberías): círculo en cada valor de las tablas ---------- */
const FKEY = 'tuberias-fav'; let favs = [];
try { const x = JSON.parse(localStorage.getItem(FKEY) || '[]'); if (Array.isArray(x)) favs = x.filter(k => typeof k === 'string'); } catch (_) {}
const saveFav = () => { try { localStorage.setItem(FKEY, JSON.stringify(favs)); } catch (_) {} };
const isFav = k => favs.includes(k);
const fs = k => `<button type="button" class="chk" data-fav="${esc(k)}" role="checkbox" aria-checked="${isFav(k)}" aria-pressed="${isFav(k)}" aria-label="Agregar a Favoritos" title="Favoritos"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></button>`;
function renderFav() {
  const el = $('#tt-fav'), G = new Map();
  for (const k of favs) {
    const [tp, a, b, c] = k.split('|'); if (tp !== 't') continue;
    const t = T[a]; if (!t || !t.filas[+b] || t.cols[+c] === undefined) continue;
    const gid = 't|' + a + '|' + b; if (!G.has(gid)) G.set(gid, { org: `${a} · ${t.etq[+b]}`, rows: [] });
    G.get(gid).rows.push(`<div class="fr" data-k="${esc(k)}">${fs(k)}<div class="ft"><span>${esc(t.cols[+c])}</span></div><b>${esc(fmt(t.filas[+b][+c]))}</b></div>`);
  }
  const grp = [...G.entries()].map(([gid, g]) => `<section class="fgp" data-g="${esc(gid)}"><div class="fgh"><span class="fg">${esc(g.org)}</span><span class="hd" role="button" tabindex="0" aria-label="Arrastrar el grupo para ordenar (o flechas arriba y abajo)" title="Arrastrar grupo completo"><svg viewBox="0 0 24 24"><circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/></svg></span></div><div class="fga"><button type="button" class="cpx" data-copy="${esc(gid)}">Copiar como imagen</button></div><div class="fl">${g.rows.join('')}</div></section>`).join('');
  el.innerHTML = G.size ? `<h2>Favoritos</h2><small>Se actualizan solos. Arrastra ⋮⋮ en el título del grupo para mover el grupo completo; toca el círculo para quitar.</small><button type="button" class="cp" id="tt-favall" style="margin-top:10px">Copiar todo como imagen</button><div id="tt-fl2">${grp}</div>`
    : '<h2>Favoritos</h2><div class="empty">Aún no hay favoritos.<br>Toca el círculo ○ en cualquier cuadrito de las tablas.</div>';
}
function favDatos(gids) {
  const out = [];
  root.querySelectorAll('#tt-fav .fgp').forEach(g => {
    if (gids && !gids.includes(g.dataset.g)) return;
    out.push({ t: g.querySelector('.fg').textContent.replace(/\s+/g, ' ').trim(),
      f: [...g.querySelectorAll('.fr')].map(r => [((r.querySelector('.ft span') || {}).textContent || '').replace(/\s+/g, ' ').trim(), ((r.querySelector('b') || {}).textContent || '').replace(/\s+/g, ' ').trim()]) });
  });
  return out;
}
function dibujarFav(G) {
  const W = 760, P = 28, sc = 2, fam = '"IBM Plex Sans",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
  const c = document.createElement('canvas'), x = c.getContext('2d');
  const wrap = (txt, font, max) => { x.font = font; const L = []; let cur = ''; for (const w of txt.split(' ')) { const t = cur ? cur + ' ' + w : w; if (x.measureText(t).width > max && cur) { L.push(cur); cur = w; } else cur = t; } if (cur) L.push(cur); return L; };
  const B = G.map(g => { const tl = wrap(g.t, '700 20px ' + fam, W - 2 * P); return { g, tl, alto: tl.length * 26 + 8 + g.f.length * 34 + 22 }; });
  const H = P + B.reduce((a, b) => a + b.alto, 0) - 22 + P;
  c.width = W * sc; c.height = H * sc; x.scale(sc, sc);
  x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); x.textBaseline = 'alphabetic';
  let y = P;
  B.forEach((b, i) => {
    if (i) { x.strokeStyle = '#BCC8D6'; x.lineWidth = 1; x.setLineDash([4, 4]); x.beginPath(); x.moveTo(P, y - 12); x.lineTo(W - P, y - 12); x.stroke(); x.setLineDash([]); }
    x.fillStyle = '#2D4666'; x.font = '700 20px ' + fam; x.textAlign = 'left';
    b.tl.forEach(l => { y += 22; x.fillText(l, P, y); y += 4; });
    y += 8;
    b.g.f.forEach(([l, v], k) => {
      if (k) { x.strokeStyle = '#E3ECF0'; x.lineWidth = 1; x.beginPath(); x.moveTo(P, y); x.lineTo(W - P, y); x.stroke(); }
      y += 23;
      x.font = '700 17px ' + fam; const vw = x.measureText(v).width;
      x.font = '400 17px ' + fam; let t = l; const max = W - 2 * P - vw - 20;
      while (t.length > 3 && x.measureText(t).width > max) t = t.slice(0, -2);
      if (t !== l) t = t.trimEnd() + '…';
      x.fillStyle = '#1B2A35'; x.textAlign = 'left'; x.fillText(t, P, y);
      x.font = '700 17px ' + fam; x.textAlign = 'right'; x.fillText(v, W - P, y); x.textAlign = 'left';
      y += 11;
    });
    y += 22;
  });
  return c;
}
function saveOrder() { const l = $('#tt-fl2'); if (!l) return; const ord = [...l.querySelectorAll('.fr')].map(r => r.dataset.k), rest = favs.filter(k => !ord.includes(k)); favs = [...ord, ...rest]; saveFav(); }
async function copiarFav(bt) {
  const G = favDatos(bt.id === 'tt-favall' ? null : [bt.dataset.copy]), o = bt.textContent; if (!G.length) return;
  const mk = async () => { if (document.fonts && document.fonts.ready) await document.fonts.ready; return await new Promise(r => dibujarFav(G).toBlob(r, 'image/png')); };
  let msg = 'No se pudo copiar';
  try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': mk() })]); msg = '¡Imagen copiada!'; }
  catch (_) {
    try {
      const b = await mk(), f = new File([b], 'favoritos.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f] }); msg = 'Compartida'; }
      else { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'favoritos.png'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); msg = 'Imagen descargada'; }
    } catch (_) {}
  }
  bt.textContent = msg; setTimeout(() => { if (bt.isConnected) bt.textContent = o; }, 1800);
}
function arrastrarGrupo(e) {
  const h = e.target.closest('.hd'); if (!h) return; e.preventDefault();
  const row = h.closest('.fgp'), list = row.parentNode; row.classList.add('drag');
  row.style.transform = 'none'; const grab = e.clientY - row.getBoundingClientRect().top;
  const mv = ev => {
    row.style.transform = 'none'; const h2 = row.offsetHeight, top = ev.clientY - grab, ctr = top + h2 / 2;
    for (let g = 0; g < 30; g++) {
      let m = false; const pv = row.previousElementSibling, nx = row.nextElementSibling;
      if (pv) { const r = pv.getBoundingClientRect(); if (ctr < r.top + r.height / 2) { list.insertBefore(row, pv); m = true; } }
      if (!m && nx) { const r = nx.getBoundingClientRect(); if (ctr > r.top + r.height / 2) { list.insertBefore(row, nx.nextSibling); m = true; } }
      if (!m) break;
    }
    row.style.transform = 'none'; const nat2 = row.getBoundingClientRect().top; row.style.transform = `translateY(${top - nat2}px)`;
  };
  const up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); row.classList.remove('drag'); row.style.transform = ''; saveOrder(); };
  addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up);
}
function teclaGrupo(e) {
  const h = e.target.closest('.hd'); if (!h || !['ArrowUp', 'ArrowDown'].includes(e.key)) return; e.preventDefault();
  const row = h.closest('.fgp'), l = row.parentNode;
  if (e.key === 'ArrowUp' && row.previousElementSibling) l.insertBefore(row, row.previousElementSibling);
  else if (e.key === 'ArrowDown' && row.nextElementSibling) l.insertBefore(row, row.nextElementSibling.nextSibling);
  row.querySelector('.hd').focus(); saveOrder();
}
function mostrarFav() { $('#tt-title').textContent = 'Favoritos'; $('#tt-main').hidden = true; $('#tt-fav').hidden = false; renderFav(); }

/* ---------- modo día / noche: usa el mismo interruptor de la barra principal del programa ----------
   Luna: todo oscuro · segundo clic en la luna: el área de trabajo en blanco y el menú izquierdo oscuro · Sol: modo día */
function marcaTema() {
  if (!root) return;
  const n = document.documentElement.dataset.tema === 'noche', blanco = n && document.documentElement.dataset.lienzo === 'blanco';
  root.querySelectorAll('.tema').forEach(b => b.classList.toggle('on', (b.dataset.tt === 'noche') === n));
  const l = root.querySelector('.tema[data-tt=noche]'); if (l) l.title = blanco ? 'Área blanca (toca de nuevo: todo oscuro)' : n ? 'Modo noche (toca de nuevo: área blanca)' : 'Modo noche';
}
function tema(v) {
  const o = document.querySelector(`[data-d=tema][data-o=${v}]`);
  if (o) o.click();
  else { const d = document.documentElement.dataset; if (v === 'noche' && d.tema === 'noche' && d.lienzo !== 'blanco') d.lienzo = 'blanco'; else { d.tema = v; d.lienzo = ''; } }
  marcaTema();
}


/* ---------- barra de zoom / pantalla completa (la misma de la simulación, en todas las ventanas de tablas) ---------- */
let zm = 1;
function zoomA(z) { zm = Math.max(.4, Math.min(2.5, z)); const b = root.querySelector('.tt-body'); if (b) b.style.zoom = zm; const p = $('#tt-zpct'); if (p) p.textContent = Math.round(zm * 100) + '%'; }
function ajustar() {
  const body = root.querySelector('.tt-body'); body.style.zoom = 1;
  const tb = $('#tt-tw table'), vis = tb && !$('#tt-tw').hidden && !$('#tt-main').hidden;
  let need = vis ? tb.scrollWidth + 32 : 0; if (vis && matchMedia('(min-width:900px)').matches) need += 380;
  const W = body.clientWidth; zoomA(need > W ? W / need : 1);
}
function centrar() { const b = root.querySelector('.tt-body'); b.scrollTo({ top: 0, left: 0 }); const s = $('#tt-tw tr.sel'); if (s && !$('#tt-tw').hidden && s.scrollIntoView) s.scrollIntoView({ block: 'center', inline: 'nearest' }); }
function barraZ(k) {
  if (k === 'mas') zoomA(zm * 1.25); else if (k === 'menos') zoomA(zm * .8); else if (k === 'cien') zoomA(1);
  else if (k === 'fit') ajustar(); else if (k === 'centrar') centrar();
  else if (k === 'pant') { if (document.fullscreenElement) document.exitFullscreen(); else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen(); }
  else if (k === 'ocultar') $('#tt-zbar').classList.toggle('min');
}

/* ---------- vista ---------- */
function setCat(c) {
  st.cat = c; $('#tt-title').textContent = c; $('#tt-main').hidden = false; $('#tt-fav').hidden = true;
  const names = ORDER.filter(n => T[n].cat === c);
  $('#tt-tabsel').innerHTML = opts(names.map(n => [n, n]), names[0]);
  setTab(names[0]);
}
function renderRowSel() { const t = T[st.tab]; $('#tt-rowsel').innerHTML = opts(t.etq.map((e, i) => [String(i), e]), String(st.row)); }
function setRow(i, scroll) {
  st.row = i; $('#tt-rowsel').value = String(i);
  root.querySelectorAll('tr.sel').forEach(x => x.classList.remove('sel'));
  const tr = $(`#tt-tw tr[data-i="${i}"]`);
  if (tr) { tr.classList.add('sel'); if (scroll && !$('#tt-tw').hidden) tr.scrollIntoView({ block: 'nearest' }); }
  renderDetail();
}
function setTab(n) { st.tab = n; st.row = 0; renderRowSel(); renderTable(); renderDetail(); renderIp(); }
function renderTable() {
  const t = T[st.tab], idx = t.filas.map((_, i) => i);
  $('#tt-tw').innerHTML = idx.length ? `<table><thead><tr>${t.cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${idx.map(i => `<tr data-i="${i}" tabindex="0" class="${i === st.row ? 'sel' : ''}">${t.filas[i].map(v => `<td>${esc(fmt(v))}</td>`).join('')}</tr>`).join('')}</tbody></table>` : '';
}
const convHtml = f => `<label class="f"><span>Valor en ${esc(f[0])}</span><input id="tt-cv" inputmode="decimal" autocomplete="off" placeholder="Escriba un número" value=""></label>
 <p class="lbl" style="margin-top:14px">Resultado en ${esc(f[2])}</p><div class="mid" id="tt-cvr" aria-live="polite">—</div>
 <button type="button" class="cp" id="tt-cvc" style="margin-top:10px" disabled>Copiar resultado</button>`;
function renderDetail() {
  const t = T[st.tab];
  $('#tt-detail').innerHTML = `<label class="f hsel"><span>Elegir fila</span><select id="tt-rowsel2" aria-label="Elegir fila">${opts(t.etq.map((e, i) => [String(i), e]), String(st.row))}</select></label><small>${esc(st.tab)}</small><dl class="kv" style="grid-template-columns:1fr 1fr">${t.cols.map((c, j) => `<div><dt><span>${esc(c)}</span>${fs('t|' + st.tab + '|' + st.row + '|' + j)}</dt><dd>${esc(fmt(t.filas[st.row][j]))}</dd></div>`).join('')}</dl>${st.tab === CONV ? convHtml(t.filas[st.row]) : ''}`;
}
function renderIp() {
  const t = T[st.tab];
  $('#tt-ip').innerHTML = t.interp ? `<div class="panel"><h2>Interpolar un valor intermedio</h2>${t.interp.map((l, i) => fld(esc(l), `<input inputmode="decimal" autocomplete="off" data-i="${i}">`)).join('')}<div id="tt-ipr"></div></div>` : '';
}
function runIp() {
  const t = T[st.tab], el = $('#tt-ipr'), xs = [...root.querySelectorAll('#tt-ip input')].map(i => i.value);
  if (!el) return;
  if (xs.every(x => x.trim() === '')) return void (el.innerHTML = '');
  try {
    const v = xs.map(num);
    el.innerHTML = v.length === 1 ? `<dl class="kv" style="grid-template-columns:1fr">${interp1d(t, v[0]).map((y, j) => y === null ? '' : `<div><dt>${esc(t.cols[j + 1])}</dt><dd>${g(y, 5)}</dd></div>`).join('')}</dl>`
      : `<p class="lbl" style="margin-top:14px">Coeficiente K</p><div class="mid">${interp2d(t, v[0], v[1]).toFixed(4)}</div><small>${esc(t.interp[0])} = ${g(v[0])} · ${esc(t.interp[1])} = ${g(v[1])}</small>`;
  } catch (e) { el.innerHTML = `<p class="err">${esc(e.message)}</p>`; }
}
function pickRow(e) {
  const tr = e.target.closest('tr[data-i]'); if (!tr) return;
  setRow(+tr.dataset.i, false);
  if (!matchMedia('(min-width:900px)').matches) $('#tt-detail').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ---------- ventana: se pone a la derecha del menú y se adapta al modo día / noche ---------- */
const CSS = `
#tt{position:fixed;top:0;right:0;bottom:0;left:0;z-index:5;display:flex;flex-direction:column;overflow:hidden;
 --bg:#E6EBF1;--sf:#FFFFFF;--ink:#142235;--mute:#52647A;--line:#BCC8D6;--ac:#1F5E99;--acs:#E3EBF4;--sel:#C4D4E8;--warms:#E9EEF5;--warmink:#2D4666;--warm:#5C7594;--grn:#2F6B5E;--pur:#4D5F8F;--err:#B3261E;
 background:var(--bg);color:var(--ink);font:400 16px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
:root[data-tema=noche]:not([data-lienzo=blanco]) #tt{--bg:#07111F;--sf:#0E1C2E;--ink:#F3F7FB;--mute:#B4C2D3;--line:#3A4D66;--ac:#8FC4F5;--acs:#1A2C43;--sel:#C4D4E8;--warms:#17283D;--warmink:#D3DFEC;--warm:#8DA2BC;--grn:#8FD0BE;--pur:#AAB8E8;--err:#FF9C94}
body.tt-open #side,body.tt-open #burger{z-index:20!important}
#tt *{box-sizing:border-box}
#tt [hidden]{display:none!important}
#tt .tt-top{flex:none;display:flex;align-items:center;gap:10px;padding:10px 14px;background:var(--sf);border-bottom:1px solid var(--line)}
#tt .tt-top b{flex:1;min-width:0;font:700 19px/1.2 system-ui,sans-serif;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#tt .tt-top button{flex:none;min-height:40px;padding:0 14px;border:1.5px solid var(--warm);border-radius:8px;background:none;color:var(--ink);font-weight:600;cursor:pointer}
#tt .tt-body{flex:1;overflow:auto;padding:16px 16px 40px;-webkit-overflow-scrolling:touch}
#tt .panel{background:var(--sf);border:1px solid var(--line);border-radius:12px;padding:18px;box-shadow:0 4px 18px rgba(0,0,0,.12)}
#tt .panel h2{font:600 17px/1.2 system-ui,sans-serif;margin:0 0 4px;color:var(--ink)}
#tt .f{display:block;margin-top:14px}
#tt .f:first-child{margin-top:0}
#tt .f>span,#tt .lbl{display:block;font-size:13px;color:var(--mute);margin:0 0 5px}
#tt input,#tt select{font:inherit;width:100%;min-height:48px;padding:10px 12px;border:1.5px solid var(--line);border-radius:8px;background-color:var(--sf);color:var(--ink);font-size:16px}
#tt select{appearance:none;-webkit-appearance:none;padding-right:38px;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='8' fill='none' stroke='%23566B79' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='M1 1l6 6 6-6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 14px center;text-overflow:ellipsis}
:root[data-tema=noche]:not([data-lienzo=blanco]) #tt select{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='8' fill='none' stroke='%23F3F7FB' stroke-width='2.4' stroke-linecap='round'%3E%3Cpath d='M1 1l6 6 6-6'/%3E%3C/svg%3E")}
:root[data-tema=noche]:not([data-lienzo=blanco]) #tt input,:root[data-tema=noche]:not([data-lienzo=blanco]) #tt select{background-color:#0A1626;border-color:#5A6F89}
#tt input:focus-visible,#tt select:focus-visible,#tt button:focus-visible,#tt tr:focus-visible{outline:3px solid var(--ac);outline-offset:1px}
#tt small{color:var(--mute);font-size:14px}
#tt .bar{display:grid;gap:12px;grid-template-columns:1fr;margin:0 0 18px}#tt .bar .f{margin:0}
#tt .cp{width:100%;min-height:48px;border:1.5px solid var(--grn);background:transparent;color:var(--grn);border-radius:8px;font:inherit;font-weight:600;cursor:pointer}
#tt .cp:disabled{opacity:.5;cursor:default}
#tt .tgrid{display:grid;gap:20px;grid-template-columns:minmax(0,1fr)}
#tt .tgrid>*{min-width:0}
#tt .tgrid.solo{grid-template-columns:minmax(0,1fr)!important}
#tt #tt-ip .panel{margin-top:16px}
#tt .tw{background:var(--sf);border:1px solid var(--line);border-radius:12px;overflow:auto;max-height:70vh}
#tt table{border-collapse:separate;border-spacing:0;width:100%;font-size:14px;font-variant-numeric:tabular-nums}
#tt th,#tt td{padding:10px 12px;text-align:right;white-space:nowrap;border-bottom:1px solid var(--line);background:var(--sf)}
#tt th{position:sticky;top:0;z-index:2;background:var(--warms);color:var(--warmink);font-weight:600;white-space:normal;min-width:92px;vertical-align:bottom}
#tt th:first-child,#tt td:first-child{position:sticky;left:0;text-align:left;font-weight:600;z-index:1;border-right:1px solid var(--line)}
#tt th:first-child{z-index:3}
#tt tbody tr{cursor:pointer}
#tt tbody tr:nth-child(even) td{background:color-mix(in srgb,var(--acs) 55%,var(--sf))}
#tt tbody tr.sel td{background:var(--sel)!important;color:#07111F;font-weight:600}
@media(hover:hover){#tt tbody tr:hover td{background:var(--warms)}#tt tbody tr.sel:hover td{background:var(--sel)}}
#tt .kv{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px 16px;margin:10px 0 0}
#tt .kv>div{background:var(--acs);border-left:4px solid var(--ac);border-radius:8px;padding:8px 10px}
#tt .kv>div:nth-child(4n+2){background:var(--warms);border-left-color:var(--warm)}
#tt .kv>div:nth-child(4n+3){background:color-mix(in srgb,var(--grn) 13%,var(--sf));border-left-color:var(--grn)}
#tt .kv>div:nth-child(4n+4){background:color-mix(in srgb,var(--pur) 13%,var(--sf));border-left-color:var(--pur)}
#tt .kv dt{font-size:13px;color:var(--mute);margin:0}#tt .kv dd{margin:0;font-weight:600;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
#tt .hsel{margin:0 0 6px}#tt .hsel select{font-weight:700;font-size:1.15em;color:var(--ac)}
#tt .mid{font:700 34px/1.1 system-ui,sans-serif;font-variant-numeric:tabular-nums}
#tt .err{color:var(--err);font-weight:600;margin-top:10px}
@media(min-width:720px){#tt .bar{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}
@media(min-width:900px){#tt .tgrid{grid-template-columns:minmax(300px,360px) minmax(0,1fr);align-items:start}#tt .tgrid aside{position:sticky;top:0}#tt .tw{max-height:calc(100vh - 250px)}}
#tt.sinside .tt-top{padding-left:62px}
#tt .tt-body{padding-bottom:84px}
#tt .zbar{position:absolute;right:14px;bottom:14px;z-index:6;display:flex;align-items:center;gap:2px;padding:4px 6px;background:var(--sf);border:1px solid var(--line);border-radius:12px;box-shadow:0 4px 18px rgba(0,0,0,.3)}
#tt .zbar button{min-height:40px;min-width:40px;padding:0 6px;border:0;background:none;color:var(--ink);cursor:pointer;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;font:600 20px/1 system-ui,sans-serif}
#tt .zbar button:hover{background:var(--warms)}
#tt .zbar u{padding:0 8px;cursor:pointer;font-weight:600;font-size:15px;min-width:54px;text-align:center;color:var(--ink)}
#tt .zbar svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#tt .zbar.min{padding:2px}#tt .zbar.min>*:not([data-zb=ocultar]){display:none}#tt .zbar.min [data-zb=ocultar] svg{transform:rotate(180deg)}
/* ===== aspecto igual al programa Tuberías, en claro y en oscuro ===== */
#tt{--ac:#0052F5;--sel:#C9D8EA;--onac:#fff;font-family:"IBM Plex Sans",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
:root[data-tema=noche]:not([data-lienzo=blanco]) #tt{--bg:#17191D;--sf:#24272D;--ink:#F3F7FB;--mute:#BAC1CC;--line:#5A606B;--ac:#4FD1FF;--acs:#31363F;--sel:#31363F;--warms:#2C3037;--warmink:#E9EDF2;--warm:#7A828F;--grn:#8FD0BE;--pur:#AAB8E8;--err:#FF9C94;--onac:#111418}
:root[data-tema=noche]:not([data-lienzo=blanco]) #tt input,:root[data-tema=noche]:not([data-lienzo=blanco]) #tt select{background-color:#1B1E23;border-color:#5A606B}
/* colores explícitos: así ningún estilo general del programa deja los números invisibles */
#tt,#tt h2,#tt h3,#tt td,#tt th,#tt dd,#tt b,#tt .mid,#tt .fr b,#tt label,#tt p{color:var(--ink)}
#tt .f>span,#tt .lbl,#tt small,#tt .kv dt,#tt .kv dd i{color:var(--mute)}
#tt .err{color:var(--err)}
#tt .panel{box-shadow:0 4px 18px rgba(0,0,0,.18)}
#tt .panel h2{color:var(--ink)}
#tt th{background:var(--acs);color:var(--ink)}
#tt .mid{font:700 38px/1.1 "Barlow Semi Condensed","IBM Plex Sans",sans-serif}
#tt .cp,#tt .cpx{background:transparent;border-color:var(--warm);color:var(--ink)}
#tt .hsel select{color:var(--ac)}
#tt tbody tr.sel td,#tt tbody tr.sel:hover td{background:#C4D4E8!important;color:#07111F!important;font-weight:600}
:root[data-tema=noche]:not([data-lienzo=blanco]) #tt tbody tr.sel td,:root[data-tema=noche]:not([data-lienzo=blanco]) #tt tbody tr.sel:hover td{background:#4FD1FF!important;color:#111418!important}
:root[data-tema=noche]:not([data-lienzo=blanco]) #tt .kv dt{color:#D6E3EC;font-weight:600}
:root[data-tema=noche]:not([data-lienzo=blanco]) #tt .kv>div{border-left-width:5px}
#tt ::placeholder{color:var(--mute);opacity:1}
#tt .kv dt{display:flex;justify-content:space-between;align-items:flex-start;gap:6px}
#tt .chk{flex:none;width:22px!important;height:22px!important;min-height:0!important;padding:0!important;border:2px solid var(--mute)!important;border-radius:50%!important;background:var(--sf)!important;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;vertical-align:middle}
#tt .chk svg{width:13px;height:13px;fill:none;stroke:#fff;stroke-width:3.6;stroke-linecap:round;stroke-linejoin:round;opacity:0}
#tt .chk[aria-pressed=true]{background:#1E9E5A!important;border-color:#1E9E5A!important}#tt .chk[aria-pressed=true] svg{opacity:1}
#tt .fg{margin:10px 0 4px;font-weight:700;font-size:14px;color:var(--warmink)}
#tt .fgp{margin:12px 0 4px;border-top:1px dashed var(--line);touch-action:pan-y}
#tt .fgh{display:flex;align-items:center;justify-content:space-between;gap:6px;padding-top:4px}#tt .fgh .fg{flex:1;min-width:0;margin:0}
#tt .fgp.drag{position:relative;z-index:5;background:var(--sf);box-shadow:0 4px 16px rgba(0,0,0,.28);border-radius:10px;padding:0 8px;border-top-color:transparent}
#tt .fga{margin:2px 0 8px}
#tt .fl .fr{display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid var(--line);font-size:15px;line-height:1.25}#tt .fl .fr:last-child{border-bottom:0}
#tt .fr .chk{width:18px!important;height:18px!important}#tt .fr .chk svg{width:11px;height:11px}
#tt .ft{flex:1;min-width:0;display:flex;flex-direction:column}#tt .fr b{font-variant-numeric:tabular-nums;text-align:right;white-space:nowrap}
#tt .hd{flex:none;width:30px;height:34px;display:inline-flex;align-items:center;justify-content:center;color:var(--mute);cursor:grab;touch-action:none;border-radius:6px}#tt .hd:active{cursor:grabbing}#tt .hd svg{width:20px;height:20px;fill:currentColor}
#tt .cpx{flex:none;border:1.5px solid var(--grn);background:transparent;color:var(--grn);border-radius:8px;padding:5px 10px;font-weight:600;font-size:14px;line-height:1.2;cursor:pointer;min-height:36px;white-space:nowrap}
#tt .empty{padding:28px 18px;text-align:center;color:var(--mute)}
#tt .tt-top .tema,#tt .tt-top .pant{padding:0 10px;min-width:44px;display:inline-flex;align-items:center;justify-content:center}
#tt .tt-top .tema svg,#tt .tt-top .pant svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#tt .tt-top .tema.on{background:var(--acs);border-color:var(--ac);color:var(--ac)}
`;
function crear() {
  if (root) return;
  const st0 = document.createElement('style'); st0.textContent = CSS; document.head.appendChild(st0);
  /* mismas letras que el programa Tuberías (si no hay internet se usa la letra del sistema) */
  if (!document.querySelector('link[data-tt-fonts]')) { const lk = document.createElement('link'); lk.rel = 'stylesheet'; lk.dataset.ttFonts = '1'; lk.href = 'https://fonts.googleapis.com/css2?family=Barlow+Semi+Condensed:wght@600;700&family=IBM+Plex+Sans:wght@400;500;600&display=swap'; document.head.appendChild(lk); }
  root = document.createElement('div'); root.id = 'tt'; root.hidden = true;
  root.innerHTML = `<div class="tt-top"><b id="tt-title"></b><button type="button" class="tema" data-tt="dia" title="Modo día" aria-label="Modo día"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 12a4 4 0 108 0a4 4 0 10-8 0M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg></button><button type="button" class="tema" data-tt="noche" title="Modo noche" aria-label="Modo noche"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14A8 8 0 0110 4a8 8 0 1010 10z"/></svg></button><button type="button" data-tt="x" aria-label="Cerrar">Cerrar ✕</button></div>
  <div class="tt-body"><div id="tt-main"><div class="bar">
   <label class="f"><span>Tabla</span><select id="tt-tabsel"></select></label>
   <label class="f"><span>Elegir fila</span><select id="tt-rowsel"></select></label></div>
  <button type="button" class="cp" id="tt-tvis" aria-expanded="true" aria-controls="tt-tw" style="margin:0 0 14px">Ocultar tabla ▲</button>
  <div class="tgrid" id="tt-grid"><aside><div class="panel" id="tt-detail"></div><div id="tt-ip"></div></aside><div class="tw" id="tt-tw"></div></div></div><div class="panel" id="tt-fav" hidden></div></div><div class="zbar" id="tt-zbar"><button type="button" data-zb="menos" title="Alejar" aria-label="Alejar">−</button><u id="tt-zpct" data-zb="cien" title="Volver a 100 %">100%</u><button type="button" data-zb="mas" title="Acercar" aria-label="Acercar">+</button><button type="button" data-zb="pant" title="Pantalla completa" aria-label="Pantalla completa"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg></button><button type="button" data-zb="fit" title="Ajustar a la pantalla" aria-label="Ajustar a la pantalla"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/></svg></button><button type="button" data-zb="centrar" title="Centrar" aria-label="Centrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/></svg></button><button type="button" data-zb="ocultar" title="Ocultar la barra" aria-label="Ocultar la barra"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6l6-6"/></svg></button></div>`;
  document.body.appendChild(root);
  root.addEventListener('click', async e => {
    const fv = e.target.closest('[data-fav]');
    if (fv) {
      e.preventDefault(); const k = fv.dataset.fav, i = favs.indexOf(k); if (i < 0) favs.push(k); else favs.splice(i, 1); saveFav();
      root.querySelectorAll('[data-fav]').forEach(x => { if (x.dataset.fav === k) { const on = isFav(k); x.setAttribute('aria-pressed', on); x.setAttribute('aria-checked', on); } });
      if (!$('#tt-fav').hidden) renderFav(); return;
    }
    const zb = e.target.closest('[data-zb]'); if (zb) return void barraZ(zb.dataset.zb);
    const cf = e.target.closest('[data-copy],#tt-favall'); if (cf) return void copiarFav(cf);
    const b = e.target.closest('[data-tt]');
    if (b) { if (b.dataset.tt === 'x') cerrar(); else if (b.dataset.tt === 'dia' || b.dataset.tt === 'noche') tema(b.dataset.tt); else { const z = document.getElementById('burger'); if (z) z.click(); } return; }
    if (e.target.closest('#tt-tvis')) {
      const btn = $('#tt-tvis'), h = !$('#tt-tw').hidden; $('#tt-tw').hidden = h;
      btn.textContent = h ? 'Mostrar tabla ▼' : 'Ocultar tabla ▲'; btn.setAttribute('aria-expanded', !h);
      $('#tt-grid').classList.toggle('solo', h); if (!h) { const s = $('#tt-tw tr.sel'); if (s) s.scrollIntoView({ block: 'nearest' }); } return;
    }
    const c = e.target.closest('#tt-cvc');
    if (c) { await copiar(convVal); c.textContent = 'Copiado ✓'; setTimeout(() => { c.textContent = 'Copiar resultado'; }, 1800); return; }
    if (e.target.closest('#tt-tw')) pickRow(e);
  });
  root.addEventListener('pointerdown', e => { if (!$('#tt-fav').hidden) arrastrarGrupo(e); });
  root.addEventListener('keydown', e => { if (!$('#tt-fav').hidden) teclaGrupo(e); if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('#tt-tw tr[data-i]')) { e.preventDefault(); pickRow(e); } });
  root.addEventListener('change', e => {
    if (e.target.id === 'tt-tabsel') setTab(e.target.value);
    else if (e.target.id === 'tt-rowsel') setRow(+e.target.value, true);
    else if (e.target.id === 'tt-rowsel2') setRow(+e.target.value, true);
  });
  root.addEventListener('input', e => {
    if (e.target.closest('#tt-ip')) return runIp();
    if (e.target.id !== 'tt-cv') return;
    const f = T[CONV].filas[st.row], txt = e.target.value.trim(), x = Number(txt.replace(',', '.')), ok = txt !== '' && isFinite(x);
    convVal = ok ? String(Number((x * f[1]).toPrecision(6))) : '';
    $('#tt-cvr').textContent = ok ? convVal : '—'; $('#tt-cvc').disabled = !ok; $('#tt-cvc').textContent = 'Copiar resultado';
  });
  addEventListener('resize', pos);
  document.addEventListener('click', () => setTimeout(pos, 280));
}
/* a la derecha del menú lateral si está visible; a pantalla completa si está oculto (celular) */
function pos() {
  if (!root || root.hidden) return;
  const s = document.getElementById('side'), r = s ? s.getBoundingClientRect() : null;
  const visible = r && r.width > 0 && r.right > 0 && getComputedStyle(s).display !== 'none' && document.body.classList.contains('sinmenu') === false && innerWidth >= 700;
  root.style.left = (visible ? r.right : 0) + 'px'; root.classList.toggle('sinside', !visible);
}
function abrir(cat) {
  crear();
  root.hidden = false; document.body.classList.add('tt-open');
  if (cat === 'Favoritos') mostrarFav(); else { if (!CATS.includes(cat)) cat = CATS[0]; setCat(cat); }
  marcaTema(); pos();
  const b = root.querySelector('.tt-body'); if (b) b.scrollTop = 0;
}
function cerrar() { if (root) root.hidden = true; document.body.classList.remove('tt-open'); document.querySelectorAll('#tubmenu .pill').forEach(b => b.classList.remove('on')); }
window.TablasTub = { abrir, cerrar, CATS: [...CATS, 'Favoritos'], datos: T };
})();
