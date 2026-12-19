/* ============================================================
   tuberias.js · Módulo Tuberías para TermoBalance
   - Autocontenido: datos + motor + UI + hooks.
   - Las tuberías de la paleta se arrastran al área de trabajo como cualquier
     bloque; sus opciones aparecen al abrir el bloque (diagrama.js llama a
     Tuberias.formulario / Tuberias.enlazar). Tuberias.abrir() abre la
     calculadora suelta (botón Tuberías del menú).
   Uso: <script src="tuberias.js?v=1"></script>
   API: Tuberias.abrir()  ·  Tuberias.abrir('Cobre tipo K')
        Tuberias.motor.calcular({...})
   ============================================================ */
(function () {
'use strict';

/* ---------- 1. DATOS ---------- */
const T = {};

T['Acero comercial Cédula 40'] = {
  eps: 4.6e-5, idIdx: 8, ced: '40',
  etq: ['1/8" (DN 6)','1/4" (DN 8)','3/8" (DN 10)','1/2" (DN 15)','3/4" (DN 20)','1" (DN 25)','1 1/4" (DN 32)','1 1/2" (DN 40)','2" (DN 50)','2 1/2" (DN 65)','3" (DN 80)','3 1/2" (DN 90)','4" (DN 100)','5" (DN 125)','6" (DN 150)','8" (DN 200)','10" (DN 250)','12" (DN 300)','14" (DN 350)','16" (DN 400)','18" (DN 450)','20" (DN 500)','24" (DN 600)'],
  filas: [
    [0.125,6,0.41,10.3,0.07,1.73,0.269,0.022,6.8,0.00039,3.66e-05,147.25],
    [0.25,8,0.54,13.7,0.09,2.24,0.364,0.03,9.2,0.00072,6.717e-05,200],
    [0.375,10,0.68,17.1,0.09,2.31,0.493,0.04,12.5,0.00133,0.0001236,272.54],
    [0.5,15,0.84,21.3,0.11,2.77,0.622,0.05,15.8,0.00211,0.000196,345.07],
    [0.75,20,1.05,26.7,0.11,2.87,0.824,0.06,20.9,0.0037,0.0003437,457.17],
    [1,25,1.32,33.4,0.13,3.38,1.049,0.08,26.6,0.006,0.0005574,579.13],
    [1.25,32,1.66,42.2,0.14,3.56,1.38,0.11,35.1,0.01039,0.0009653,764.86],
    [1.5,40,1.9,48.3,0.15,3.68,1.61,0.13,40.9,0.01414,0.001314,891.23],
    [2,50,2.38,60.3,0.15,3.91,2.067,0.17,52.5,0.02333,0.002168,1143.99],
    [2.5,65,2.88,73,0.2,5.16,2.469,0.2,62.7,0.03326,0.00309,1368.19],
    [3,80,3.5,88.9,0.22,5.49,3.068,0.25,77.9,0.05132,0.004768,1700.07],
    [3.5,90,4,102,0.23,5.74,3.548,0.29,90.1,0.06868,0.006381,1966.01],
    [4,100,4.5,114,0.24,6.02,4.026,0.33,102,0.0884,0.008213,2228.7],
    [5,125,5.56,141,0.26,6.55,5.047,0.42,128,0.1391,0.01291,2794.64],
    [6,150,6.63,168,0.28,7.11,6.065,0.5,154,0.2006,0.01864,3357.25],
    [8,200,8.63,219,0.32,8.18,7.981,0.66,203,0.3472,0.03226,4423.19],
    [10,250,10.8,273,0.37,9.27,10.02,0.83,255,0.5479,0.0509,5555.07],
    [12,300,12.8,324,0.41,10.3,11.94,0.99,303,0.7771,0.07219,6610.14],
    [14,350,14,356,0.44,11.1,13.13,1.09,333,0.9396,0.08729,7266.23],
    [16,400,16,406,0.51,12.7,15,1.25,381,1.227,0.114,8307.97],
    [18,450,18,457,0.56,14.3,16.88,1.4,429,1.553,0.1443,9349.71],
    [20,500,20,508,0.59,15.1,18.81,1.56,478,1.931,0.1794,10422.32],
    [24,600,24,610,0.69,17.5,22.63,1.88,575,2.792,0.2594,12536.67]
  ]
};

T['Acero comercial Cédula 80'] = {
  eps: 4.6e-5, idIdx: 8, ced: '80',
  etq: T['Acero comercial Cédula 40'].etq,
  filas: [
    [0.125,6,0.41,10.3,0.1,2.41,0.215,0.0179,5.5,0.00025,2.35e-05,119.45],
    [0.25,8,0.54,13.7,0.12,3.02,0.302,0.025,7.7,0.0005,4.617e-05,167.7],
    [0.375,10,0.68,17.1,0.13,3.2,0.423,0.0353,10.7,0.00098,9.067e-05,233.97],
    [0.5,15,0.84,21.3,0.15,3.73,0.546,0.0455,13.9,0.00162,0.000151,302.75],
    [0.75,20,1.05,26.7,0.15,3.91,0.742,0.0618,18.8,0.003,0.0002787,410.35],
    [1,25,1.32,33.4,0.18,4.55,0.957,0.0798,24.3,0.00499,0.0004636,530.13],
    [1.25,32,1.66,42.2,0.19,4.85,1.278,0.1065,32.5,0.00891,0.0008278,708.26],
    [1.5,40,1.9,48.3,0.2,5.08,1.5,0.125,38.1,0.01227,0.00114,830.8],
    [2,50,2.38,60.3,0.22,5.54,1.939,0.1616,49.3,0.02051,0.001905,1074.54],
    [2.5,65,2.88,73,0.28,7.01,2.323,0.1936,59,0.02944,0.002735,1286.64],
    [3,80,3.5,88.9,0.3,7.62,2.9,0.2417,73.7,0.0459,0.004264,1606.75],
    [3.5,90,4,102,0.32,8.08,3.364,0.2803,85.4,0.06174,0.005736,1862.59],
    [4,100,4.5,114,0.34,8.56,3.826,0.3188,97.2,0.07986,0.007419,2119.19],
    [5,125,5.56,141,0.38,9.53,4.813,0.4011,122,0.1263,0.01173,2663.09],
    [6,150,6.63,168,0.43,11,5.761,0.4801,146,0.181,0.01682,3187.29],
    [8,200,8.63,219,0.5,12.7,7.625,0.6354,194,0.3174,0.02949,4226.7],
    [10,250,10.8,273,0.59,15.1,9.564,0.7972,243,0.4986,0.04632,5297.97],
    [12,300,12.8,324,0.69,17.5,11.38,0.948,289,0.7056,0.06555,6301.3],
    [14,350,14,356,0.75,19.1,12.5,1.042,318,0.8521,0.07916,6929.86],
    [16,400,16,406,0.84,21.4,14.31,1.193,364,1.117,0.1038,7933.19],
    [18,450,18,457,0.94,23.8,16.13,1.344,410,1.418,0.1317,8936.52],
    [20,500,20,508,1.03,26.2,17.94,1.495,456,1.755,0.163,9939.86],
    [24,600,24,610,1.22,30.9,21.56,1.797,548,2.535,0.2344,11946.52]
  ]
};

T['Cobre tipo K'] = {
  eps: 1.5e-6, idIdx: 7,
  etq: ['1/8" (OD 6.35 mm)','1/4" (OD 9.53 mm)','3/8" (OD 12.7 mm)','1/2" (OD 15.88 mm)','0.625" (OD 19.05 mm)','3/4" (OD 22.23 mm)','1" (OD 28.58 mm)','1 1/4" (OD 34.93 mm)','1 1/2" (OD 41.28 mm)','2" (OD 53.98 mm)','2 1/2" (OD 66.68 mm)','3" (OD 79.38 mm)','3 1/2" (OD 92.08 mm)','4" (OD 104.8 mm)','5" (OD 130.2 mm)','6" (OD 155.6 mm)','8" (OD 206.4 mm)','10" (OD 257.2 mm)','12" (OD 308 mm)'],
  filas: [
    [0.125,0.25,6.35,0.035,0.889,0.18,0.015,4.572,0.0001767,1.642e-05],
    [0.25,0.375,9.53,0.049,1.245,0.277,0.023,7.036,0.0004185,3.888e-05],
    [0.375,0.5,12.7,0.049,1.245,0.402,0.0335,10.21,0.0008814,8.189e-05],
    [0.5,0.625,15.88,0.049,1.245,0.527,0.0439,13.39,0.001515,0.0001407],
    [0.625,0.75,19.05,0.049,1.245,0.652,0.0543,16.56,0.002319,0.0002154],
    [0.75,0.875,22.23,0.065,1.651,0.745,0.0621,18.92,0.003027,0.0002812],
    [1,1.125,28.58,0.065,1.651,0.995,0.0829,25.27,0.0054,0.0005017],
    [1.25,1.375,34.93,0.065,1.651,1.245,0.1037,31.62,0.008454,0.0007854],
    [1.5,1.625,41.28,0.072,1.829,1.481,0.1234,37.62,0.01196,0.001111],
    [2,2.125,53.98,0.083,2.108,1.959,0.1632,49.76,0.02093,0.001945],
    [2.5,2.625,66.68,0.095,2.413,2.435,0.2029,61.85,0.03234,0.003004],
    [3,3.125,79.38,0.109,2.769,2.907,0.2423,73.84,0.04609,0.004282],
    [3.5,3.625,92.08,0.12,3.048,3.385,0.2821,85.98,0.06249,0.005806],
    [4,4.125,104.8,0.134,3.404,3.857,0.3214,97.97,0.08114,0.007538],
    [5,5.125,130.2,0.16,4.064,4.805,0.4004,122,0.1259,0.0117],
    [6,6.125,155.6,0.192,4.877,5.741,0.4784,145.8,0.1798,0.0167],
    [8,8.125,206.4,0.271,6.883,7.583,0.6319,192.6,0.3136,0.02914],
    [10,10.125,257.2,0.338,8.585,9.449,0.7874,240,0.487,0.04524],
    [12,12.125,308,0.405,10.287,11.315,0.9429,287.4,0.6983,0.06487]
  ]
};

T['Hierro dúctil'] = {
  eps: 2.4e-4, idIdx: 7,
  etq: ['3" (OD 100.6 mm)','4" (OD 121.9 mm)','6" (OD 175.3 mm)','8" (OD 229.9 mm)','10" (OD 281.9 mm)','12" (OD 355.3 mm)','14" (OD 388.6 mm)','16" (OD 442 mm)','18" (OD 495.3 mm)','20" (OD 548.6 mm)','24" (OD 655.3 mm)','30" (OD 812.8 mm)','36" (OD 972.8 mm)','42" (OD 1130.3 mm)','48" (OD 1290.3 mm)'],
  filas: [
    [3,3.96,100.6,0.32,8.13,3.32,0.277,84.3,0.0601,0.005585],
    [4,4.8,121.9,0.315,8,4.17,0.348,105.9,0.0948,0.008816],
    [6,6.9,175.3,0.315,8,6.27,0.523,159.3,0.2144,0.01993],
    [8,9.05,229.9,0.315,8,8.42,0.702,213.9,0.3867,0.03594],
    [10,11.1,281.9,0.325,8.255,10.45,0.871,265.4,0.5956,0.05535],
    [12,13.2,355.3,0.345,8.763,12.51,1.043,317.8,0.8536,0.07933],
    [14,15.3,388.6,0.375,9.525,14.55,1.213,369.6,1.155,0.1073],
    [16,17.4,442,0.395,10.033,16.61,1.384,421.9,1.505,0.1398],
    [18,19.5,495.3,0.405,10.287,18.69,1.558,474.7,1.905,0.1771],
    [20,21.6,548.6,0.425,10.795,20.75,1.729,527.1,2.348,0.2182],
    [24,25.8,655.3,0.425,10.795,24.95,2.079,633.7,3.395,0.3155],
    [30,32,812.8,0.465,11.811,31.07,2.589,789.2,5.265,0.4893],
    [36,38.3,972.8,0.505,12.827,37.29,3.108,947.2,7.584,0.7049],
    [42,44.5,1130.3,0.535,13.589,43.43,3.619,1103.1,10.287,0.956],
    [48,50.8,1290.3,0.585,14.859,49.63,4.136,1260.6,13.434,1.2485]
  ]
};

T['Tubo G1 (OD y espesor)'] = {
  eps: 3e-7, idIdx: 6,
  etq: ['OD 3.18 mm · t 0.813 mm','OD 3.18 mm · t 0.889 mm','OD 4.76 mm · t 0.813 mm','OD 4.76 mm · t 0.889 mm','OD 6.35 mm · t 0.889 mm','OD 6.35 mm · t 1.24 mm','OD 7.94 mm · t 0.889 mm','OD 7.94 mm · t 1.24 mm','OD 9.53 mm · t 0.889 mm','OD 9.53 mm · t 1.24 mm','OD 12.7 mm · t 1.24 mm','OD 12.7 mm · t 1.65 mm','OD 15.88 mm · t 1.24 mm','OD 15.88 mm · t 1.65 mm','OD 19.05 mm · t 1.24 mm','OD 19.05 mm · t 1.65 mm','OD 22.23 mm · t 1.24 mm','OD 22.23 mm · t 1.65 mm','OD 25.4 mm · t 1.65 mm','OD 25.4 mm · t 2.11 mm','OD 31.75 mm · t 1.65 mm','OD 31.75 mm · t 2.11 mm','OD 38.1 mm · t 1.65 mm','OD 38.1 mm · t 2.11 mm','OD 44.45 mm · t 1.65 mm','OD 44.45 mm · t 2.11 mm','OD 50.8 mm · t 1.65 mm','OD 50.8 mm · t 2.11 mm'],
  filas: [
    ['1/8',3.18,0.032,0.813,0.061,0.00508,1.549,2.029e-05,1.885e-06],
    ['1/8',3.18,0.035,0.889,0.055,0.00458,1.397,1.65e-05,1.533e-06],
    ['3/16',4.76,0.032,0.813,0.124,0.01029,3.137,8.319e-05,7.728e-06],
    ['3/16',4.76,0.035,0.889,0.117,0.00979,2.985,7.53e-05,6.996e-06],
    ['1/4',6.35,0.035,0.889,0.18,0.015,4.572,0.0001767,1.642e-05],
    ['1/4',6.35,0.049,1.24,0.152,0.01267,3.861,0.000126,1.171e-05],
    ['5/16',7.94,0.035,0.889,0.243,0.02021,6.16,0.0003207,2.98e-05],
    ['5/16',7.94,0.049,1.24,0.215,0.01788,5.448,0.0002509,2.331e-05],
    ['3/8',9.53,0.035,0.889,0.305,0.0254,7.747,0.0005074,4.714e-05],
    ['3/8',9.53,0.049,1.24,0.277,0.02308,7.036,0.0004185,3.888e-05],
    ['1/2',12.7,0.049,1.24,0.402,0.0335,10.21,0.0008814,8.189e-05],
    ['1/2',12.7,0.065,1.65,0.37,0.0308,9.4,0.0007467,6.937e-05],
    ['5/8',15.88,0.049,1.24,0.527,0.04392,13.39,0.001515,0.0001407],
    ['5/8',15.88,0.065,1.65,0.495,0.04125,12.57,0.001336,0.0001242],
    ['3/4',19.05,0.049,1.24,0.652,0.05433,16.56,0.002319,0.0002154],
    ['3/4',19.05,0.065,1.65,0.62,0.05167,15.75,0.002097,0.0001948],
    ['7/8',22.23,0.049,1.24,0.777,0.06475,19.74,0.003293,0.0003059],
    ['7/8',22.23,0.065,1.65,0.745,0.06208,18.92,0.003027,0.0002812],
    [1,25.4,0.065,1.65,0.87,0.0725,22.1,0.004128,0.0003835],
    [1,25.4,0.083,2.11,0.834,0.0695,21.18,0.003794,0.0003524],
    [1.25,31.75,0.065,1.65,1.12,0.09333,28.45,0.006842,0.0006356],
    [1.25,31.75,0.083,2.11,1.084,0.09033,27.53,0.006409,0.0005954],
    [1.5,38.1,0.065,1.65,1.37,0.1142,34.8,0.01024,0.000951],
    [1.5,38.1,0.083,2.11,1.334,0.1112,33.88,0.009706,0.0009017],
    [1.75,44.45,0.065,1.65,1.62,0.135,41.15,0.01431,0.00133],
    [1.75,44.45,0.083,2.11,1.584,0.132,40.23,0.01368,0.001271],
    [2,50.8,0.065,1.65,1.87,0.1558,47.5,0.01907,0.001772],
    [2,50.8,0.083,2.11,1.834,0.1528,46.58,0.01835,0.001704]
  ]
};

T['Tubo G2 (OD, t, ID)'] = {
  eps: 3e-7, idIdx: 2,
  etq: ['OD 6 mm · t 0.8 mm','OD 6 mm · t 1 mm','OD 8 mm · t 1 mm','OD 8 mm · t 1.2 mm','OD 15 mm · t 1.2 mm','OD 15 mm · t 1.5 mm','OD 20 mm · t 1.2 mm','OD 20 mm · t 1.5 mm','OD 25 mm · t 1.5 mm','OD 25 mm · t 2 mm','OD 32 mm · t 1.5 mm','OD 32 mm · t 2 mm','OD 40 mm · t 1.5 mm','OD 40 mm · t 2 mm','OD 50 mm · t 1.5 mm','OD 50 mm · t 2 mm','OD 60 mm · t 2 mm','OD 60 mm · t 2.8 mm','OD 80 mm · t 2.8 mm','OD 100 mm · t 3.5 mm','OD 120 mm · t 3.5 mm','OD 140 mm · t 5 mm','OD 160 mm · t 5.5 mm','OD 180 mm · t 6 mm','OD 200 mm · t 7 mm','OD 220 mm · t 8 mm','OD 240 mm · t 9 mm','OD 260 mm · t 10 mm'],
  filas: [
    [6,0.8,4.4,1.521e-05],[6,1,4,1.257e-05],[8,1,6,2.827e-05],[8,1.2,5.6,2.463e-05],
    [15,1.2,12.6,0.0001247],[15,1.5,12,0.0001131],[20,1.2,17.6,0.0002433],[20,1.5,17,0.000227],
    [25,1.5,22,0.0003801],[25,2,21,0.0003464],[32,1.5,29,0.0006605],[32,2,28,0.0006158],
    [40,1.5,37,0.001075],[40,2,36,0.001018],[50,1.5,47,0.001735],[50,2,46,0.001662],
    [60,2,56,0.002463],[60,2.8,54.4,0.002324],[80,2.8,74.4,0.004347],[100,3.5,93,0.006793],
    [120,3.5,113,0.01003],[140,5,130,0.01327],[160,5.5,149,0.01744],[180,6,168,0.02217],
    [200,7,186,0.02717],[220,8,204,0.03269],[240,9,222,0.03871],[260,10,240,0.04524]
  ]
};

T['Tubo G3 (con presión)'] = {
  eps: 3e-7, idIdx: 2,
  etq: ['OD 16 mm · t 1.5 mm · 16 bar','OD 20 mm · t 1.5 mm · 16 bar','OD 25 mm · t 1.9 mm · 16 bar','OD 32 mm · t 2.4 mm · 16 bar','OD 40 mm · t 3 mm · 16 bar','OD 50 mm · t 2.4 mm · 10 bar','OD 50 mm · t 3.7 mm · 16 bar','OD 63 mm · t 3 mm · 10 bar','OD 63 mm · t 4.7 mm · 16 bar','OD 75 mm · t 3.6 mm · 10 bar','OD 75 mm · t 5.6 mm · 16 bar','OD 90 mm · t 2.8 mm · 6 bar','OD 90 mm · t 4.3 mm · 10 bar','OD 90 mm · t 6.7 mm · 16 bar','OD 125 mm · t 3.1 mm · 6 bar','OD 125 mm · t 4.8 mm · 10 bar','OD 125 mm · t 7.4 mm · 16 bar','OD 160 mm · t 4 mm · 6 bar','OD 160 mm · t 6.2 mm · 10 bar','OD 160 mm · t 9.5 mm · 16 bar','OD 200 mm · t 4.9 mm · 6 bar','OD 200 mm · t 7.7 mm · 10 bar','OD 200 mm · t 11.9 mm · 16 bar','OD 250 mm · t 6.2 mm · 6 bar','OD 250 mm · t 9.6 mm · 10 bar','OD 250 mm · t 14.8 mm · 16 bar','OD 400 mm · t 9.8 mm · 6 bar','OD 500 mm · t 12.3 mm · 6 bar'],
  filas: [
    [16,1.5,13,0.0001327,16],[20,1.5,17,0.000227,16],[25,1.9,21.2,0.000353,16],[32,2.4,27.2,0.0005811,16],
    [40,3,34,0.0009079,16],[50,2.4,45.2,0.001605,10],[50,3.7,42.6,0.001425,16],[63,3,57,0.002552,10],
    [63,4.7,53.6,0.002256,16],[75,3.6,67.8,0.00361,10],[75,5.6,63.8,0.003197,16],[90,2.8,84.4,0.005595,6],
    [90,4.3,81.4,0.005204,10],[90,6.7,76.6,0.004608,16],[125,3.1,118.8,0.01108,6],[125,4.8,115.4,0.01046,10],
    [125,7.4,110.2,0.009538,16],[160,4,152,0.01815,6],[160,6.2,147.6,0.01711,10],[160,9.5,141,0.01561,16],
    [200,4.9,190.2,0.02841,6],[200,7.7,184.6,0.02676,10],[200,11.9,176.2,0.02438,16],[250,6.2,237.6,0.04434,6],
    [250,9.6,230.8,0.04184,10],[250,14.8,220.4,0.03815,16],[400,9.8,380.4,0.1137,6],[500,12.3,475.4,0.1775,6]
  ]
};

/* Tablas virtuales: copian C40/C80 cambiando solo ε */
T['Acero galvanizado'] = { ...T['Acero comercial Cédula 40'], eps: 1.5e-4 };
T['Hierro fundido']   = { ...T['Acero comercial Cédula 40'], eps: 2.4e-4 };
T['PVC C-40']         = { ...T['Acero comercial Cédula 40'], eps: 3e-7 };
T['PVC C-80']         = { ...T['Acero comercial Cédula 80'], eps: 3e-7 };
T['Polietileno']      = { ...T['Acero comercial Cédula 40'], eps: 3e-7 };
T['Concreto']         = { ...T['Acero comercial Cédula 40'], eps: 1.2e-4 };

/* ---------- 2. MOTOR ---------- */
const Motor = {
  factorFriccion(Re, relRug) {
    if (Re <= 0) return 0;
    if (Re < 2300) return 64 / Re;
    if (Re < 4000) return 0.03;
    let f = 0.25 / Math.pow(Math.log10(relRug / 3.7 + 5.74 / Math.pow(Re, 0.9)), 2);
    for (let i = 0; i < 8; i++) f = 1 / Math.pow(-2 * Math.log10(relRug / 3.7 + 2.51 / (Re * Math.sqrt(f))), 2);
    return f;
  },
  /* dz = elevación entre la entrada y la salida (m): positiva si el flujo sube, negativa si baja */
  calcular({ Q, D, L, eps, K, rho, mu, dz = 0, eta = 0.75 }) {
    const A = Math.PI * D * D / 4;
    const V = Q / A;
    const Re = rho * V * D / mu;
    const f = Motor.factorFriccion(Re, eps / D);
    const g = 9.81;
    const hf = f * (L / D) * V * V / (2 * g);
    const hm = K * V * V / (2 * g);
    const hL = hf + hm;
    const hT = hL + dz;
    const dP = rho * g * hT;
    const P_hid = rho * g * Q * hT;
    const P_eje = P_hid > 0 ? P_hid / eta : 0;
    const regimen = Re < 2300 ? 'Laminar' : Re < 4000 ? 'Transición' : 'Turbulento';
    return { A, V, Re, f, hf, hm, hL, dz, hT, dP, P_hid, P_eje, regimen };
  }
};

/* K de los accesorios (método de Crane): K = fT · Le/D, con fT según el tamaño de la tubería; algunos tienen K fijo */
const FT = [[0.62, .027], [0.82, .025], [1.05, .023], [1.38, .022], [1.61, .021], [2.07, .019], [3.07, .018], [4.03, .017], [5.05, .016], [6.07, .015], [10.02, .014], [15, .013], [1e9, .012]];
const fTde = Dmm => { const i = (isFinite(Dmm) && Dmm > 0 ? Dmm : 52.5) / 25.4; return (FT.find(([m]) => i <= m * 1.02) || FT[FT.length - 1])[1]; };
const ACC = {
  'Globo, abierta': 340, 'Ángulo, abierta': 150, 'Compuerta, abierta': 8, 'Compuerta ¾': 35, 'Compuerta ½': 160, 'Compuerta ¼': 900,
  'Retención oscilante': 100, 'Retención de bola': 150, 'Mariposa 2–8 in': 45, 'Mariposa 10–14 in': 35, 'Mariposa 16–24 in': 25,
  'Pie, disco de vástago': 420, 'Pie, disco de bisagras': 75,
  'Codo de 90°': 30, 'Codo de 90° y radio largo': 20, 'Codo de 45°': 16, 'Codo de 90° para calle': 50, 'Codo de 45° para calle': 26, 'Codo de retorno': 50,
  'Te, flujo por la línea principal': 20, 'Te, flujo por la ramificación': 60
};
const KFIJO = { 'Entrada con bordes cuadrados': .5, 'Entrada proyectada': .78, 'Salida a tanque': 1, 'Entrada achaflanada': .25 };
const KREDOND = { '0': .5, '0.02': .28, '0.04': .24, '0.06': .15, '0.10': .09 };
/* K de un accesorio por su nombre; null si no hay dato (por ejemplo el orificio) */
function kAcc(nombre, Dmm) {
  const m = /^Entrada redond\..*= ([\d.]+)$/.exec(nombre);
  if (m) return KREDOND[m[1]] ?? null;
  if (nombre in KFIJO) return KFIJO[nombre];
  return nombre in ACC ? ACC[nombre] * fTde(Dmm) : null;
}

/* ---------- 3. MODAL ---------- */
function abrirModal(tablaInicial) {
  const old = document.getElementById('tub-modal');
  if (old) old.remove();
  const tabla = tablaInicial && T[tablaInicial] ? tablaInicial : 'Acero comercial Cédula 40';
  const epsDef = T[tabla].eps;

  const modal = document.createElement('div');
  modal.id = 'tub-modal';
  modal.innerHTML = `
    <div id="tub-overlay" style="position:fixed;inset:0;background:rgba(0,0,0,.65);z-index:9998;display:flex;align-items:center;justify-content:center;padding:16px">
      <div style="background:#fff;color:#111;border-radius:14px;max-width:620px;width:100%;max-height:94vh;overflow:auto;padding:20px;font-family:system-ui,-apple-system,sans-serif;box-shadow:0 20px 60px rgba(0,0,0,.4)">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
          <h2 style="margin:0;font-size:20px;display:flex;align-items:center;gap:10px">
            <img src="icon-192.png" alt="" style="width:32px;height:32px;border-radius:8px">
            Tuberías
          </h2>
          <button id="tub-x" style="border:0;background:none;font-size:26px;line-height:1;cursor:pointer;color:#666">✕</button>
        </div>
        <div style="display:grid;gap:12px;grid-template-columns:1fr 1fr">
          <label style="display:block"><span style="font-size:13px;color:#666;display:block;margin-bottom:4px">Material</span>
            <select id="tub-tabla" style="width:100%;padding:10px;border:1px solid #ccd;border-radius:8px;font-size:15px">
              ${Object.keys(T).map(k => `<option${k === tabla ? ' selected' : ''}>${k}</option>`).join('')}
            </select>
          </label>
          <label style="display:block"><span style="font-size:13px;color:#666;display:block;margin-bottom:4px">Tamaño</span>
            <select id="tub-tam" style="width:100%;padding:10px;border:1px solid #ccd;border-radius:8px;font-size:15px"></select>
          </label>
        </div>
        <div style="display:grid;gap:12px;grid-template-columns:1fr 1fr;margin-top:10px">
          <label style="display:block"><span style="font-size:13px;color:#666;display:block;margin-bottom:4px">Longitud (m)</span>
            <input id="tub-L" value="10" inputmode="decimal" style="width:100%;padding:10px;border:1px solid #ccd;border-radius:8px;font-size:15px">
          </label>
          <label style="display:block"><span style="font-size:13px;color:#666;display:block;margin-bottom:4px">Caudal (m³/h)</span>
            <input id="tub-Q" value="5" inputmode="decimal" style="width:100%;padding:10px;border:1px solid #ccd;border-radius:8px;font-size:15px">
          </label>
          <label style="display:block"><span style="font-size:13px;color:#666;display:block;margin-bottom:4px">Rugosidad ε (m)</span>
            <input id="tub-eps" value="${epsDef}" inputmode="decimal" style="width:100%;padding:10px;border:1px solid #ccd;border-radius:8px;font-size:15px">
          </label>
          <label style="display:block"><span style="font-size:13px;color:#666;display:block;margin-bottom:4px">ΣK accesorios</span>
            <input id="tub-K" value="2" inputmode="decimal" style="width:100%;padding:10px;border:1px solid #ccd;border-radius:8px;font-size:15px">
          </label>
          <label style="display:block"><span style="font-size:13px;color:#666;display:block;margin-bottom:4px">Densidad ρ (kg/m³)</span>
            <input id="tub-rho" value="998" inputmode="decimal" style="width:100%;padding:10px;border:1px solid #ccd;border-radius:8px;font-size:15px">
          </label>
          <label style="display:block"><span style="font-size:13px;color:#666;display:block;margin-bottom:4px">Viscosidad μ (Pa·s)</span>
            <input id="tub-mu" value="0.00102" inputmode="decimal" style="width:100%;padding:10px;border:1px solid #ccd;border-radius:8px;font-size:15px">
          </label>
        </div>
        <button id="tub-calc" style="width:100%;margin-top:14px;padding:13px;border:0;border-radius:10px;background:#0A7EA8;color:#fff;font-size:16px;font-weight:700;cursor:pointer">Calcular</button>
        <div id="tub-res" style="margin-top:14px"></div>
      </div>
    </div>`;
  document.body.appendChild(modal);

  const $ = id => modal.querySelector('#' + id);
  const fillTam = () => {
    const t = T[$('tub-tabla').value];
    $('tub-tam').innerHTML = t.etq.map((e, i) => `<option value="${i}">${e}</option>`).join('');
  };
  $('tub-tabla').addEventListener('change', () => {
    fillTam();
    $('tub-eps').value = T[$('tub-tabla').value].eps;
  });
  fillTam();
  $('tub-x').addEventListener('click', () => modal.remove());
  $('tub-overlay').addEventListener('click', e => { if (e.target.id === 'tub-overlay') modal.remove(); });
  $('tub-calc').addEventListener('click', () => {
    const t = T[$('tub-tabla').value], i = +$('tub-tam').value, f = t.filas[i];
    const D = f[t.idIdx] / 1000;
    const r = Motor.calcular({
      Q: +$('tub-Q').value / 3600, D, L: +$('tub-L').value,
      eps: +$('tub-eps').value, K: +$('tub-K').value,
      rho: +$('tub-rho').value, mu: +$('tub-mu').value
    });
    const n = v => v.toLocaleString('es', { maximumFractionDigits: 4 });
    $('tub-res').innerHTML = `
      <div style="background:#f5f7fa;border-radius:10px;padding:14px;font-size:14px;color:#111">
        <div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #e0e5ea"><span>Régimen</span><b>${r.regimen} (Re = ${n(r.Re)})</b></div>
        <div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #e0e5ea"><span>Velocidad</span><b>${n(r.V)} m/s</b></div>
        <div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #e0e5ea"><span>f (Darcy)</span><b>${n(r.f)}</b></div>
        <div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #e0e5ea"><span>hf fricción</span><b>${n(r.hf)} m</b></div>
        <div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #e0e5ea"><span>hm menores</span><b>${n(r.hm)} m</b></div>
        <div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #e0e5ea"><span>Pérdida total</span><b>${n(r.hL)} m · ΔP = ${n(r.dP/1000)} kPa</b></div>
        <div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #e0e5ea"><span>Potencia hidráulica</span><b>${n(r.P_hid)} W</b></div>
        <div style="display:flex;justify-content:space-between;padding:6px 0"><span>Potencia eje (η=0.75)</span><b>${n(r.P_eje)} W</b></div>
      </div>`;
  });
}

const MATCH = [
  ['cédula 40', 'Acero comercial Cédula 40'],
  ['cédula 80', 'Acero comercial Cédula 80'],
  ['cobre tipo k', 'Cobre tipo K'],
  ['hierro dúctil', 'Hierro dúctil'],
  ['tubo g1', 'Tubo G1 (OD y espesor)'],
  ['tubo g2', 'Tubo G2 (OD, t, ID)'],
  ['tubo g3', 'Tubo G3 (con presión)'],
  ['galvanizado', 'Acero galvanizado'],
  ['hierro fundido', 'Hierro fundido'],
  ['pvc c-40', 'PVC C-40'],
  ['pvc c-80', 'PVC C-80'],
  ['polietileno', 'Polietileno'],
  ['concreto', 'Concreto']
];

/* ---------- 4. OPCIONES DE LA TUBERÍA EN LA HOJA DEL BLOQUE ---------- */
const nv = v => Number(String(v).replace(',', '.'));
const tablaDe = nombre => { const m = MATCH.find(([k]) => String(nombre).toLowerCase().includes(k)); return m ? m[1] : 'Acero comercial Cédula 40'; };
const opt = (arr, sel) => arr.map(([v, tx]) => `<option value="${v}"${String(v) === String(sel) ? ' selected' : ''}>${tx}</option>`).join('');
/* HTML con las opciones; los datos se guardan en el propio bloque (b.tub) */
const vacia = v => String(v ?? '').trim() === '';
const diamDe = d => { const t = T[d.tabla], f = t && t.filas[+d.tam]; let D = f ? f[t.idIdx] / 1000 : NaN; if (!vacia(d.Di) && isFinite(nv(d.Di))) D = nv(d.Di) / 1000; return D; };
const num4 = v => v.toLocaleString('es', { maximumFractionDigits: 4 });
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
/* valores por defecto de una tubería; b.tub guarda lo que el usuario cambió */
const defTub = b => { const tabla = tablaDe(b.eq); return { tabla, tam: 0, L: '10', Q: '', z: '0', eps: T[tabla].eps, K: '0', rho: '998', mu: '0.00102', Di: '', ver: { Q: false, Re: false, f: false, L: false, dP: false } }; };
const datosDe = b => Object.assign(defTub(b), b.tub || {});
/* diámetro interior (m) de una tubería, aunque no se haya abierto su hoja */
const diametro = b => { const d = datosDe(b); return T[d.tabla] ? diamDe(d) : NaN; };
/* unidad en la que se escribe y se muestra el caudal (el caudal se guarda siempre en m³/h) */
const unidadQ = (d, ctx) => { const l = ctx && ctx.unidades ? ctx.unidades() : null; return l ? (l.includes(d.uQ) ? d.uQ : l[0]) : 'm³/h'; };
/* accesorios enganchados a la tubería, con su K (los que no tienen dato no suman) */
function accesorios(d, ctx) {
  const Dmm = diamDe(d) * 1000;
  const lista = (ctx && ctx.accs ? ctx.accs() : []).map(a => ({ ...a, k: kAcc(a.eq, Dmm) }));
  const auto = lista.reduce((t, a) => t + (a.k || 0), 0), extra = isFinite(nv(d.K)) ? nv(d.K) : 0;
  return { lista, auto, extra, total: auto + extra };
}
function htmlAcc(d, ctx) {
  const a = accesorios(d, ctx), n = a.lista.length;
  const filas = a.lista.map(x => `<tr><td>${esc(x.n)}</td><td>${x.bomba && ctx && ctx.bombaTxt ? esc(ctx.bombaTxt(x.id)) : x.k == null ? 'sin K' : 'K = ' + num4(x.k)}</td></tr>`).join('');
  const tramo = ctx && ctx.tramo ? ctx.tramo() : 1;
  return `${tramo > 1 ? `<div class="info">Esta tubería es parte de un tramo de ${tramo} tuberías unidas con codos. Las corrientes se conectan solo en los extremos del tramo; aquí solo se escriben longitud, elevación y accesorios. Cada codo entre dos tuberías se cuenta una sola vez, en la más delgada.</div>` : ''}
    <div class="info"><b>Accesorios enganchados: ${n}</b> · ΣK total = ${num4(a.total)}${a.extra ? ` (${num4(a.auto)} de accesorios + ${num4(a.extra)} adicional)` : ''}${n ? `<table>${filas}</table>` : ''}</div>`;
}
/* caudal (m³/h): el escrito, o el de la corriente de entrada del tramo (flujo másico / densidad) */
function caudalDe(d, ctx, sinSim) {
  if (!vacia(d.Q)) return { Qh: nv(d.Q), origen: '' };
  const f = ctx && (sinSim ? ctx.caudalR : ctx.caudal), kg = f ? f() : null, rho = nv(d.rho);
  return kg != null && rho > 0 ? { Qh: kg / rho, origen: ' (de la corriente)' } : { Qh: null, origen: '' };
}
/* caudal, velocidad, Reynolds y f de la tubería; null en lo que todavía no se puede calcular */
function resumen(b, ctx, sinSim) {
  const d = b.tub; if (!d || !T[d.tabla]) return null;
  const D = diamDe(d), rho = nv(d.rho), mu = nv(d.mu), { Qh } = caudalDe(d, ctx, sinSim);
  const r = { Qh: Qh > 0 ? Qh : null, V: null, Re: null, f: null };
  if (!(Qh > 0 && D > 0 && rho > 0 && mu > 0)) return r;
  r.V = Qh / 3600 / (Math.PI * D * D / 4); r.Re = rho * r.V * D / mu;
  const f = Motor.factorFriccion(r.Re, nv(d.eps) / D); r.f = isFinite(f) ? f : null;
  return r;
}
/* líneas que se dibujan junto a la tubería según lo marcado en "Mostrar" */
/* unidades de presión para la caída de presión (las del sistema elegido en el programa) */
const unidadesP = ctx => ctx && ctx.unidadesP ? ctx.unidadesP() : ['kPa'];
const unidadP = (d, ctx) => { const l = unidadesP(ctx); return l.includes(d.uP) ? d.uP : l[0]; };
/* ΔP (Pa) → unidad elegida */
const dpEn = (Pa, u, ctx) => ctx && ctx.convP ? +ctx.convP(Pa / 101325, u, 1) : Pa / 1000;
/* caída de presión total (Pa) de la tubería; null si todavía faltan datos */
function caidaP(b, ctx) {
  const d = b.tub, r = resumen(b, ctx, true); if (!d || !r || r.Qh == null) return null;
  const p = { Q: r.Qh / 3600, D: diamDe(d), L: nv(d.L), eps: nv(d.eps), K: accesorios(d, ctx).total, rho: nv(d.rho), mu: nv(d.mu), dz: vacia(d.z) ? 0 : nv(d.z) };
  if (![p.Q, p.D, p.L, p.eps, p.K, p.rho, p.mu, p.dz].every(isFinite) || !(p.Q > 0 && p.D > 0 && p.rho > 0 && p.mu > 0 && p.L >= 0)) return null;
  return Motor.calcular(p).dP;
}
/* líneas de datos bajo la tubería: { a: rótulo, v: valor, d: true si lo escribió el usuario (va en azul) } */
function etiquetasD(b, ctx) {
  const d = b.tub, v = d && d.ver; if (!v || !(v.Q || v.Re || v.f || v.L || v.dP)) return [];
  const r = resumen(b, ctx, true) || {}, l = [];
  if (v.Q) { const u = unidadQ(d, ctx); l.push({ a: 'Caudal', v: `${r.Qh == null ? '?' : ctx && ctx.conv ? +(+ctx.conv(r.Qh, u, 1)).toPrecision(5) : +r.Qh.toPrecision(5)} ${u}`, d: !vacia(d.Q) }); }
  if (v.Re) l.push({ a: 'Re', v: `${r.Re == null ? '?' : Math.round(r.Re)}` });
  if (v.f) l.push({ a: 'f', v: `${r.f == null ? '?' : +r.f.toFixed(4)}` });
  if (v.L) { const ok = isFinite(nv(d.L)) && !vacia(d.L); l.push({ a: 'Longitud', v: `${ok ? +nv(d.L).toPrecision(6) : '?'} m`, d: ok }); }
  if (v.dP) { const u = unidadP(d, ctx), dp = caidaP(b, ctx); l.push({ a: 'ΔP', v: `${dp == null ? '?' : +dpEn(dp, u, ctx).toPrecision(5)} ${u}` }); }
  return l;
}
const etiquetas = (b, ctx) => etiquetasD(b, ctx).map(x => `${x.a} ${x.v}`);
function formulario(b, ctx) {
  const d = b.tub = datosDe(b); d.ver = Object.assign({ Q: false, Re: false, f: false, L: false, dP: false }, d.ver);
  if (!T[d.tabla]) d.tabla = tablaDe(b.eq);
  const campo = (k, tx, ph = '') => `<label class="campo">${tx}<input data-tf="${k}" inputmode="decimal" value="${d[k]}" placeholder="${ph}"></label>`;
  const u = unidadQ(d, ctx), campoQ = ctx && ctx.unidades
    ? `<label class="campo">Caudal<span style="white-space:nowrap"><input data-tf="Q" inputmode="decimal" value="${vacia(d.Q) ? '' : ctx.conv(d.Q, u, 1)}" placeholder="el de la corriente" style="width:100px"> <select data-tu="Q" style="width:96px">${ctx.unidades().map(x => `<option${x === u ? ' selected' : ''}>${x}</option>`).join('')}</select></span></label>`
    : campo('Q', 'Caudal (m³/h)');
  const nomB = String(b.n).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  /* el formulario se reparte en secciones (data-sec); la barra de botones de arriba la pone diagrama.js */
  return `<div class="card" id="tf"><div data-sec="tub"><h3>Opciones de la tubería</h3>
    <label class="campo">Material<select data-tf="tabla">${opt(Object.keys(T).map(k => [k, k]), d.tabla)}</select></label>
    <label class="campo">Tamaño<select data-tf="tam">${opt(T[d.tabla].etq.map((e, i) => [i, e]), d.tam)}</select></label>
    ${campo('Di', 'Diámetro interior (mm), opcional', 'el de la tabla')}${campo('L', 'Longitud (m)')}${campo('z', 'Elevación Δz (m): + sube, − baja', '0')}${campoQ}${campo('eps', 'Rugosidad ε (m)')}
    ${campo('rho', 'Densidad ρ (kg/m³)')}${campo('mu', 'Viscosidad μ (Pa·s)')}</div>
    <div data-sec="acc"><h3>Accesorios</h3><div id="tf-acc">${htmlAcc(d, ctx)}</div>
    ${campo('K', 'K adicional (manual)', '0')}</div>
    <div data-sec="mos"><h3>Mostrar de «${nomB}»</h3>
    <table>${[['Q', 'Caudal'], ['Re', 'Número de Reynolds'], ['f', 'Factor de fricción'], ['L', 'Longitud'], ['dP', 'Caída de presión']].map(([k, n]) => `<tr><td><label><input type="checkbox" data-tv="${k}"${d.ver[k] ? ' checked' : ''}> ${n}</label>${k === 'dP' ? ` <select data-tup="1" style="width:92px;margin-left:8px">${unidadesP(ctx).map(x => `<option${x === unidadP(d, ctx) ? ' selected' : ''}>${x}</option>`).join('')}</select>` : ''}</td></tr>`).join('')}</table>
    ${ctx && ctx.infoSistema ? `<div id="tf-sis" style="margin-top:14px;padding-top:12px;border-top:1px solid rgba(0,0,0,.12)">${ctx.infoSistema()}</div>` : ''}
    <button class="btn" data-tf-todas="1" style="margin-top:12px">Aplicar a todas las tuberías</button></div>
    <div data-sec="res"><h3>Resultado</h3><div id="tf-res"></div></div></div>`;
}
function calcularEn(box, d, ctx) {
  const out = box.querySelector('#tf-res'), D = diamDe(d), rho = nv(d.rho);
  const acc = accesorios(d, ctx), { Qh, origen } = caudalDe(d, ctx, false);
  if (Qh == null) { out.innerHTML = '<div class="mal">Sin caudal: escríbelo, o conecta una corriente de entrada con flujo y simula el diagrama.</div>'; return; }
  const p = { Q: Qh / 3600, D, L: nv(d.L), eps: nv(d.eps), K: acc.total, rho, mu: nv(d.mu), dz: vacia(d.z) ? 0 : nv(d.z) };
  if (![p.Q, p.D, p.L, p.eps, p.K, p.rho, p.mu, p.dz].every(isFinite) || !(p.Q > 0 && p.D > 0 && p.rho > 0 && p.mu > 0 && p.L >= 0)) { out.innerHTML = '<div class="mal">Revisa los datos: caudal, diámetro, densidad y viscosidad deben ser mayores que 0.</div>'; return; }
  const r = Motor.calcular(p), n = num4, u = unidadQ(d, ctx), qv = ctx && ctx.conv ? +ctx.conv(Qh, u, 1) : Qh;
  const fila = (a, b) => `<tr><td>${a}</td><td><b>${b}</b></td></tr>`;
  out.innerHTML = `<table>${fila('Caudal', n(qv) + ' ' + u + origen)}${fila('Diámetro interior', n(D * 1000) + ' mm')}${fila('Régimen', r.regimen + ' (Re = ' + n(r.Re) + ')')}${fila('Velocidad', n(r.V) + ' m/s')}${fila('f (Darcy)', n(r.f))}${fila('hf fricción', n(r.hf) + ' m')}${fila('hm accesorios (ΣK = ' + n(acc.total) + ')', n(r.hm) + ' m')}${fila('Pérdida (fricción + accesorios)', n(r.hL) + ' m')}${fila('Elevación Δz', n(r.dz) + ' m')}${fila('Carga total', n(r.hT) + ' m · ΔP = ' + n(dpEn(r.dP, unidadP(d, ctx), ctx)) + ' ' + unidadP(d, ctx))}${fila('Potencia hidráulica', n(r.P_hid) + ' W')}${fila('Potencia en el eje (η = 0.75)', n(r.P_eje) + ' W')}</table>${r.hT < 0 ? '<small>Carga total negativa: la caída vence las pérdidas y no hace falta bomba (ΔP negativo = la presión aumenta).</small>' : ''}`;
}
function enlazar(root, b, guardar, ctx) {
  const box = root.querySelector('#tf'); if (!box) return;
  const d = b.tub, ver = () => { box.querySelector('#tf-acc').innerHTML = htmlAcc(d, ctx); }, redib = () => { if (ctx && ctx.redibujar) ctx.redibujar(); };
  /* el caudal se escribe en la unidad elegida y se guarda en m³/h */
  const poner = (k, v) => { d[k] = k === 'Q' && ctx && ctx.conv && !vacia(v) ? ctx.conv(v, unidadQ(d, ctx), 0) : v; };
  box.addEventListener('input', e => { const k = e.target.dataset.tf; if (!k || e.target.tagName === 'SELECT') return; poner(k, e.target.value); guardar(); if (k === 'K' || k === 'Di') ver(); redib(); });
  box.addEventListener('change', e => {
    const t = e.target;
    if (t.dataset.sis != null) { if (ctx && ctx.sisCambio) { ctx.sisCambio(t); if (t.dataset.sis === 'modo') box.querySelector('#tf-sis').innerHTML = ctx.infoSistema(); } return; }
    if (t.dataset.tv) { d.ver = { ...d.ver, [t.dataset.tv]: t.checked }; guardar(); return redib(); }
    if (t.dataset.tup) { d.uP = t.value; guardar(); return redib(); }
    if (t.dataset.tu) { /* otra unidad: el número escrito se conserva y pasa a leerse en la nueva */
      const u0 = unidadQ(d, ctx), u1 = t.value, q = box.querySelector('[data-tf=Q]');
      if (!vacia(d.Q)) d.Q = ctx.conv(ctx.conv(d.Q, u0, 1), u1, 0);
      d.uQ = u1; q.value = vacia(d.Q) ? '' : ctx.conv(d.Q, u1, 1); guardar(); return redib();
    }
    const k = t.dataset.tf; if (!k) return;
    if (k !== 'Q') d[k] = t.value;
    if (k === 'tabla') {
      d.tam = 0; d.eps = T[d.tabla].eps;
      box.querySelector('[data-tf=tam]').innerHTML = opt(T[d.tabla].etq.map((x, i) => [i, x]), 0);
      box.querySelector('[data-tf=eps]').value = d.eps;
    }
    guardar(); ver(); redib();
  });
  /* el botón Calcular está en la barra de arriba (fuera de #tf); después se muestra la sección Resultado */
  const bCalc = root.querySelector('[data-tf-calc]') || box.querySelector('[data-tf-calc]');
  if (bCalc) bCalc.addEventListener('click', () => { calcularEn(box, d, ctx); if (ctx && ctx.verSec) ctx.verSec('res'); });
  /* copia lo marcado en "Mostrar en el diagrama" (y la unidad de ΔP) a todas las tuberías del diagrama */
  box.querySelector('[data-tf-todas]').addEventListener('click', () => {
    (ctx && ctx.tubos ? ctx.tubos() : []).forEach(o => { if (o === b) return; const od = o.tub = datosDe(o); od.ver = { ...d.ver }; if (d.uP) od.uP = d.uP; });
    guardar(); redib();
  });
}

/* ---------- 5. API ---------- */
/* diámetro nominal para el rótulo del diagrama: pulgadas y milímetros */
function nominal(b) {
  const d = datosDe(b), tb = T[d.tabla], e = tb && tb.etq && tb.etq[+d.tam]; if (!e) return '';
  const m = /^(.*?)\s*\(DN (\d+)\)$/.exec(e);
  return m ? `Diámetro nominal ${m[1]} (${m[2]} mm)` : `Tamaño ${e}`;
}
/* rótulo del diagrama, dos líneas: "Acero comercial (Tubería 1)" y "Ced-40, NPS 2in, DN50mm" */
function rotulo(b) {
  const d = datosDe(b), tb = T[d.tabla]; if (!tb) return [String(b.n)];
  const mat = d.tabla.replace(/\s+(Cédula|C-)\s*\d+$/, '').replace(/\s+C-\d+$/, '');
  const e = (tb.etq && tb.etq[+d.tam]) || '', p = [];
  if (tb.ced) p.push('Ced-' + tb.ced);
  let m;
  if ((m = /^(.*?)\s*\(DN (\d+)\)$/.exec(e))) p.push('NPS ' + m[1].replace(/"/g, 'in'), 'DN' + m[2] + 'mm');
  else if ((m = /^(.*?)\s*\(OD ([\d.]+) mm\)$/.exec(e))) p.push('NPS ' + m[1].replace(/"/g, 'in'), 'OD' + m[2] + 'mm');
  else if (e) p.push(...e.split(' · ').map(s => s.replace(/^(OD|t) /, '$1').replace(/ (mm|bar)$/, '$1')));
  return [`${mat} (${b.n})`, p.join(', ')].filter(Boolean);
}

/* ---------- 6. BOMBAS: ecuación de energía (Bernoulli) ----------
   Se resuelve el tramo completo donde está la bomba:
     P1/γ + z1 + v1²/2g + hA − hR − hL = P2/γ + z2 + v2²/2g
   hA = carga que la bomba agrega al fluido; hR = carga que retira (turbina o motor); hL = pérdidas de las tuberías del tramo.
   Potencia al fluido = γ·Q·hA · Entrada (eje) = potencia al fluido / η (bomba) · Eje (salida) = potencia del fluido · η (turbina) */
const GR = 9.81, FT_M = 0.3048;
const defBomba = () => ({ sent: 'agrega', eta: '70', hA: '', P: '', uH: 'm', ver: { hA: false, Pf: false, Pe: false, eta: false } });
/* b.bomba guarda lo que el usuario cambió: hA siempre en m y la potencia en kJ/h; se muestran en la unidad elegida */
const bombaDe = b => { /* se completa EN SITIO: quien guardó una referencia sigue editando el mismo objeto */
  const d = defBomba(); if (!b.bomba) b.bomba = d; const bm = b.bomba;
  Object.keys(d).forEach(k => { if (bm[k] === undefined) bm[k] = d[k]; }); bm.ver = Object.assign({ hA: false, Pf: false, Pe: false, eta: false }, bm.ver); return bm; };
const unidadesW = c => c && c.unidadesW ? c.unidadesW() : ['kW'];
const unidadW = (bm, c) => { const l = unidadesW(c); return l.includes(bm.uP) ? bm.uP : l.includes('kW') ? 'kW' : l.includes('hp') ? 'hp' : l[0]; };
const aW = (kJh, u, c) => c && c.convW ? +c.convW(kJh, u, 1) : kJh / 3600;
const deW = (v, u, c) => c && c.convW ? +c.convW(v, u, 0) : v * 3600;
const aUH = (m, u) => u === 'ft' ? m / FT_M : m, deUH = (v, u) => u === 'ft' ? v * FT_M : v;
const etaDe = bm => { const v = nv(bm.eta) / 100; return v > 0 && v <= 1 ? v : 0.7; };
const f5 = v => v == null || !isFinite(v) ? '?' : +(+v).toPrecision(5);
const lleno = v => !vacia(v) && isFinite(nv(v));

/* carga que necesita el tramo: presión + elevación + velocidad + pérdidas */
function reqTramo(c) {
  const h = c.host; if (!h) return null;
  const rs = resumen(h, c.ctxDe(h), true), Qh = rs && rs.Qh, rho = nv(datosDe(h).rho);
  if (!(Qh > 0) || !(rho > 0)) return { Qh: Qh > 0 ? Qh : null, rho: rho > 0 ? rho : null, Hreq: null, notas: ['Falta el caudal: escríbelo en la tubería, o conecta una corriente de entrada con flujo y simula.'] };
  const Q = Qh / 3600, notas = [], V = new Map(); let hL = 0, dz = 0, ok = true;
  c.tubos.forEach(p => {
    const d = datosDe(p), D = diamDe(d);
    const prm = { Q, D, L: nv(d.L), eps: nv(d.eps), K: accesorios(d, c.ctxDe(p)).total, rho: nv(d.rho), mu: nv(d.mu), dz: vacia(d.z) ? 0 : nv(d.z) };
    if (![prm.Q, prm.D, prm.L, prm.eps, prm.K, prm.rho, prm.mu, prm.dz].every(isFinite) || !(prm.D > 0 && prm.rho > 0 && prm.mu > 0 && prm.L >= 0)) { ok = false; notas.push(`Revisa los datos de «${p.n}» (diámetro, longitud, ρ, μ).`); return; }
    const r = Motor.calcular(prm); hL += r.hL; dz += r.dz; V.set(p.id, r.V);
  });
  if (c.dzSis != null && isFinite(c.dzSis)) dz = c.dzSis;
  if (!ok) return { Qh, rho, Hreq: null, notas };
  const gam = rho * GR;
  let hp = 0;
  if (c.pin != null && c.pout != null) hp = (c.pout - c.pin) * 101325 / gam;
  else notas.push('Falta la presión de un extremo del tramo: se tomó ΔP/γ = 0 (escríbela en la corriente, o conecta un tanque).');
  const v1 = c.v0in ? 0 : (V.get(c.tuboIn && c.tuboIn.id) || 0), v2 = c.v0out ? 0 : (V.get(c.tuboOut && c.tuboOut.id) || 0);
  const hv = (v2 * v2 - v1 * v1) / (2 * GR);
  return { Qh, rho, gam, hp, dz, hv, hL, Hreq: hp + dz + hv + hL, notas };
}
/* reparte la carga que falta entre las bombas del tramo que no tienen dato propio */
function resolverBombas(c) {
  const rq = reqTramo(c), res = new Map(); let rem = rq && rq.Hreq != null ? rq.Hreq : null; const libres = [];
  c.bombasTramo.forEach(p => {
    const bm = bombaDe(p), s = bm.sent === 'retira' ? -1 : 1, eta = etaDe(bm), r = { id: p.id, s, eta, mag: null, src: null, Pf: null, Pe: null };
    if (lleno(bm.hA)) { r.mag = nv(bm.hA); r.src = 'dato'; }
    else if (lleno(bm.P) && rq && rq.Qh > 0 && rq.rho > 0) { const W = nv(bm.P) * 1000 / 3600, Pf = s > 0 ? W * eta : W / eta; r.mag = Pf / (rq.rho * GR * rq.Qh / 3600); r.src = 'potencia'; }
    if (r.mag != null) { if (rem != null) rem -= s * r.mag; } else libres.push(r);
    res.set(p.id, r);
  });
  libres.forEach(r => { if (rem != null) { r.mag = r.s * rem / libres.length; r.src = 'calculado'; } });
  res.forEach(r => { if (r.mag != null && rq && rq.Qh > 0 && rq.rho > 0) { r.Pf = rq.rho * GR * (rq.Qh / 3600) * r.mag; r.Pe = r.s > 0 ? r.Pf / r.eta : r.Pf * r.eta; } });
  return { res, rq };
}
/* resultado de una bomba (m, W); sin tubería solo conoce lo que el usuario escribió */
function resultadoBomba(b, c) {
  const bm = bombaDe(b);
  if (!c || !c.host) return { id: b.id, s: bm.sent === 'retira' ? -1 : 1, eta: etaDe(bm), mag: lleno(bm.hA) ? nv(bm.hA) : null, src: lleno(bm.hA) ? 'dato' : null, Pf: null, Pe: null, rq: null };
  const { res, rq } = resolverBombas(c), r = res.get(b.id) || { id: b.id, s: 1, eta: etaDe(bm), mag: null, src: null, Pf: null, Pe: null };
  return { ...r, rq };
}
const kJhDe = W => W * 3.6;
/* líneas de datos de la bomba: d = true cuando el valor lo escribió el usuario (va en azul) */
function etiquetasBombaD(b, c) {
  const bm = bombaDe(b), v = bm.ver; if (!(v.hA || v.Pf || v.Pe || v.eta)) return [];
  const r = resultadoBomba(b, c), ag = r.s > 0, uW = unidadW(bm, c), l = [];
  if (v.hA) l.push({ a: ag ? 'hA' : 'hR', v: `${r.mag == null ? '?' : f5(aUH(r.mag, bm.uH))} ${bm.uH}`, d: r.src === 'dato' });
  if (v.Pf) l.push({ a: ag ? 'Potencia al fluido' : 'Potencia retirada', v: `${r.Pf == null ? '?' : f5(aW(kJhDe(r.Pf), uW, c))} ${uW}` });
  if (v.Pe) l.push({ a: ag ? 'Potencia de entrada' : 'Potencia en el eje', v: `${r.Pe == null ? '?' : f5(aW(kJhDe(r.Pe), uW, c))} ${uW}`, d: r.src === 'potencia' });
  if (v.eta) l.push({ a: 'η', v: `${f5(r.eta * 100)} %`, d: lleno(bm.eta) });
  return l;
}
const etiquetasBomba = (b, c) => etiquetasBombaD(b, c).map(x => `${x.a} ${x.v}`);
/* texto corto para la lista de accesorios de la tubería */
function bombaTxt(b, c) { const r = resultadoBomba(b, c), bm = bombaDe(b); return r.mag == null ? 'bomba · sin hA todavía' : `bomba · ${r.s > 0 ? 'hA' : 'hR'} = ${f5(aUH(r.mag, bm.uH))} ${bm.uH}`; }
function htmlResBomba(b, c) {
  const r = resultadoBomba(b, c), bm = bombaDe(b), ag = r.s > 0, uW = unidadW(bm, c), rq = r.rq;
  if (!c || !c.host) return '<div class="info">Engancha la bomba a una tubería (arrástrala sobre el tubo) para que calcule hA con la ecuación de energía. Mientras tanto puedes escribir hA, el rendimiento y la potencia.</div>';
  const fila = (a, v) => `<tr><td>${a}</td><td><b>${v}</b></td></tr>`, W = v => v == null ? '?' : f5(aW(kJhDe(v), uW, c)) + ' ' + uW;
  const eq = rq && rq.Hreq != null ? fila('Presión ΔP/γ', f5(rq.hp) + ' m') + fila('Elevación Σ Δz', f5(rq.dz) + ' m') + fila('Velocidad Δ(v²/2g)', f5(rq.hv) + ' m') + fila('Pérdidas Σ hL (fricción + accesorios)', f5(rq.hL) + ' m') + fila('Carga que necesita el tramo', f5(rq.Hreq) + ' m') : '';
  const origen = { dato: 'escrito por ti', potencia: 'calculado desde la potencia', calculado: 'calculado con la ecuación de energía' }[r.src] || '';
  const neg = r.mag != null && r.mag < 0;
  return `<table>${rq && rq.Qh ? fila('Caudal', f5(rq.Qh) + ' m³/h') : ''}${rq && rq.rho ? fila('Densidad ρ · peso específico γ', f5(rq.rho) + ' kg/m³ · ' + f5(rq.rho * GR) + ' N/m³') : ''}${eq}${fila(ag ? 'Carga añadida hA' : 'Carga retirada hR', (r.mag == null ? '?' : f5(aUH(r.mag, bm.uH)) + ' ' + bm.uH) + (origen ? ` <small>(${origen})</small>` : ''))}${fila('Rendimiento η', f5(r.eta * 100) + ' %')}${fila(ag ? 'Potencia entregada al fluido (γ·Q·hA)' : 'Potencia retirada del fluido (γ·Q·hR)', W(r.Pf))}${fila(ag ? 'Potencia de entrada (eje) = potencia al fluido / η' : 'Potencia en el eje = potencia del fluido · η', W(r.Pe))}</table>${neg ? '<div class="mal">La carga resulta negativa: con este sentido la bomba no hace falta (el fluido ya trae energía de sobra). Cambia a «Salida de energía» si quieres que la retire.</div>' : ''}${(rq && rq.notas || []).map(n => `<small>${esc(n)}</small>`).join('<br>')}${c.bombasTramo.length > 1 ? '<small>Hay varias bombas en el tramo: la carga que falta se reparte en partes iguales entre las que no tienen dato propio.</small>' : ''}`;
}
function formularioBomba(b, c) {
  const bm = bombaDe(b), r = resultadoBomba(b, c), ag = r.s > 0, uW = unidadW(bm, c), ph = placeBomba(b, c);
  const sel = (k, lista, u) => `<select data-bu="${k}" style="width:92px">${lista.map(x => `<option${x === u ? ' selected' : ''}>${x}</option>`).join('')}</select>`;
  return `<div class="card" id="bm"><h3>Energía de la bomba</h3>
    <div class="fila"><button class="btn${ag ? ' on' : ''}" data-bs="agrega">⬆ Entrada de energía (bomba)</button><button class="btn${ag ? '' : ' on'}" data-bs="retira">⬇ Salida de energía (turbina)</button></div>
    <label class="campo">Rendimiento η (%)<input data-bf="eta" inputmode="decimal" value="${esc(bm.eta)}" placeholder="70"></label>
    <label class="campo">${ag ? 'Carga añadida hA' : 'Carga retirada hR'}<span style="white-space:nowrap"><input data-bf="hA" inputmode="decimal" value="${lleno(bm.hA) ? f5(aUH(nv(bm.hA), bm.uH)) : ''}" placeholder="${ph.hA}" style="width:100px"> ${sel('H', ['m', 'ft'], bm.uH)}</span></label>
    <label class="campo">${ag ? 'Potencia de entrada (eje)' : 'Potencia en el eje (salida)'}<span style="white-space:nowrap"><input data-bf="P" inputmode="decimal" value="${lleno(bm.P) ? f5(aW(nv(bm.P), uW, c)) : ''}" placeholder="${ph.P}" style="width:100px"> ${sel('P', unidadesW(c), uW)}</span></label>
    <small>Escribe hA o la potencia: lo que dejes vacío se calcula (rendimiento por defecto 70 %).</small>
    <h3 style="margin-top:12px">Mostrar en el diagrama</h3>
    <table>${[['hA', ag ? 'Carga añadida hA' : 'Carga retirada hR'], ['Pf', ag ? 'Potencia entregada al fluido' : 'Potencia retirada del fluido'], ['Pe', ag ? 'Potencia de entrada (eje)' : 'Potencia en el eje'], ['eta', 'Rendimiento η']].map(([k, n]) => `<tr><td><label><input type="checkbox" data-bv="${k}"${bm.ver[k] ? ' checked' : ''}> ${n}</label></td></tr>`).join('')}</table>
    <button class="btn" data-bm-todas="1">Aplicar a todas las bombas</button>
    <div id="bm-res" style="margin-top:10px">${htmlResBomba(b, c)}</div></div>`;
}
function placeBomba(b, c) {
  const r = resultadoBomba(b, c), bm = bombaDe(b), uW = unidadW(bm, c);
  return { hA: r.mag != null && r.src !== 'dato' ? String(f5(aUH(r.mag, bm.uH))) : 'se calcula', P: r.Pe != null && r.src !== 'potencia' ? String(f5(aW(kJhDe(r.Pe), uW, c))) : 'se calcula' };
}
function enlazarBomba(root, b, guardar, c) {
  const box = root.querySelector('#bm'); if (!box) return;
  const bm = bombaDe(b), redib = () => { if (c && c.redibujar) c.redibujar(); };
  const refrescar = () => {
    box.querySelector('#bm-res').innerHTML = htmlResBomba(b, c);
    const ph = placeBomba(b, c); box.querySelector('[data-bf=hA]').placeholder = ph.hA; box.querySelector('[data-bf=P]').placeholder = ph.P;
  };
  const rehacer = () => { box.outerHTML = formularioBomba(b, c); enlazarBomba(root, b, guardar, c); };
  box.addEventListener('input', e => {
    const k = e.target.dataset.bf; if (!k) return;
    const v = e.target.value, ok = lleno(v);
    if (k === 'eta') bm.eta = v;
    if (k === 'hA') { bm.hA = ok ? String(deUH(nv(v), bm.uH)) : ''; if (ok) { bm.P = ''; box.querySelector('[data-bf=P]').value = ''; } }
    if (k === 'P') { bm.P = ok ? String(deW(nv(v), unidadW(bm, c), c)) : ''; if (ok) { bm.hA = ''; box.querySelector('[data-bf=hA]').value = ''; } }
    guardar(); refrescar(); redib();
  });
  box.addEventListener('click', e => {
    const t = e.target.closest('[data-bs],[data-bm-todas]'); if (!t) return;
    if (t.dataset.bs) { bm.sent = t.dataset.bs; guardar(); rehacer(); return redib(); }
    (c && c.bombas ? c.bombas() : []).forEach(o => { if (o === b) return; const ob = bombaDe(o); ob.ver = { ...bm.ver }; ob.uH = bm.uH; if (bm.uP) ob.uP = bm.uP; });
    guardar(); redib();
  });
  box.addEventListener('change', e => {
    const t = e.target;
    if (t.dataset.bv) { bm.ver = { ...bm.ver, [t.dataset.bv]: t.checked }; guardar(); return redib(); }
    if (t.dataset.bu === 'H') { const u0 = bm.uH, u1 = t.value; if (lleno(bm.hA)) bm.hA = String(deUH(aUH(nv(bm.hA), u0), u1)); bm.uH = u1; guardar(); rehacer(); return redib(); }
    if (t.dataset.bu === 'P') { const u0 = unidadW(bm, c), u1 = t.value; if (lleno(bm.P)) bm.P = String(deW(aW(nv(bm.P), u0, c), u1, c)); bm.uP = u1; guardar(); rehacer(); return redib(); }
  });
}
/* información general de un sistema de tuberías: balance de energía real (con pérdidas) o ideal (Bernoulli) */
function sistema(c) {
  const o = { ok: true, notas: [], tubos: [], hf: 0, hm: 0, dzT: 0 }; let rho = null; const V = new Map();
  c.tubos.forEach(({ b, ctx }) => {
    const d = datosDe(b), D = diamDe(d), rs = resumen(b, ctx, true), Qh = rs && rs.Qh;
    if (!(Qh > 0)) { o.ok = false; o.notas.push(`Falta el caudal en «${b.n}»: escríbelo en la tubería, o conecta una corriente con flujo y simula.`); return; }
    const p = { Q: Qh / 3600, D, L: nv(d.L), eps: nv(d.eps), K: accesorios(d, ctx).total, rho: nv(d.rho), mu: nv(d.mu), dz: vacia(d.z) ? 0 : nv(d.z) };
    if (![p.Q, p.D, p.L, p.eps, p.K, p.rho, p.mu, p.dz].every(isFinite) || !(p.D > 0 && p.rho > 0 && p.mu > 0 && p.L >= 0)) { o.ok = false; o.notas.push(`Revisa los datos de «${b.n}» (diámetro, longitud, ρ, μ).`); return; }
    const r = Motor.calcular(p); rho = rho || p.rho;
    o.tubos.push({ id: b.id, n: b.n, Qh, V: r.V, Re: r.Re, f: r.f, hf: r.hf, hm: r.hm, hL: r.hL, dz: r.dz });
    o.hf += r.hf; o.hm += r.hm; o.dzT += r.dz; V.set(b.id, r.V);
  });
  if (!o.ok || !o.tubos.length) { o.ok = false; return o; }
  const g = GR, gam = rho * g, usa = c.dzSis != null && isFinite(c.dzSis);
  Object.assign(o, { rho, gam, Qh: o.tubos[0].Qh, hL: o.hf + o.hm, dz: usa ? c.dzSis : o.dzT, dzSis: usa });
  if (c.pin != null && c.pout != null) o.hp = (c.pout - c.pin) * 101325 / gam; else { o.hp = 0; o.notas.push('Falta la presión de un extremo del sistema: se tomó ΔP/γ = 0 (escríbela en la corriente, o conecta un tanque).'); }
  const v1 = c.v0in ? 0 : (V.get(c.tuboIn && c.tuboIn.id) || 0), v2 = c.v0out ? 0 : (V.get(c.tuboOut && c.tuboOut.id) || 0);
  o.v1 = v1; o.v2 = v2; o.hv = (v2 * v2 - v1 * v1) / (2 * g);
  o.Hideal = o.hp + o.dz + o.hv; o.Hreq = o.Hideal + o.hL;
  o.dPL = gam * o.hL; o.dPz = gam * o.dz; o.dPtot = gam * (o.hL + o.dz);
  const Hv = -(o.hp + o.dz); o.vTor = Hv > 0 ? Math.sqrt(2 * g * Hv) : null;
  return o;
}
window.Tuberias = { sistema, formularioBomba, enlazarBomba, etiquetasBomba, etiquetasBombaD, etiquetasD, bombaTxt, resultadoBomba, rotulo, nominal, abrir: abrirModal, motor: Motor, datos: T, formulario, enlazar, kAcc, etiquetas, resumen, diametro };
})();
