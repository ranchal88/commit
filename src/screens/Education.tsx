import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, Dimensions, StatusBar, Image, TouchableOpacity, Alert, ScrollView, Linking } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { SvgXml } from 'react-native-svg';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import MaskedView from '@react-native-masked-view/masked-view';
import { colors, spacing } from '../theme/tokens';
import { styles } from './styles/Education.styles';
import MediaCard from '../components/MediaCard';
import { youtubeVideosEn, youtubeVideosEs, youtubeShortsEn, youtubeShortsEs, spotifyPodcastsEn, spotifyPodcastsEs, pdfPapers, MediaItem } from './EducationData';
import { getCompleted, toggleCompleted, SectionKey } from '../lib/storage';



const { width, height } = Dimensions.get('window');

// Contenido del SVG para el fondo
const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 924.828 641.181" xmlns:xlink="http://www.w3.org/1999/xlink" role="img" artist="Katerina Limpitsouni" source="https://undraw.co/">
  <g id="Group_38" data-name="Group 38" transform="translate(-518.523 -233.926)">
    <path id="Path_568-234" data-name="Path 568" d="M265.274,678.706S147.642,624.554,188.966,587,265.274,678.706,265.274,678.706Z" transform="translate(361.027 110.69)" fill="#e6e6e6"/>
    <path id="Path_569-235" data-name="Path 569" d="M260.278,693.981S206.21,516.33,285.827,524.826,260.278,693.981,260.278,693.981Z" transform="translate(363.975 108.052)" fill="#e6e6e6"/>
    <path id="Path_570-236" data-name="Path 570" d="M221.829,671.266l2.269,29.717.036.513a136.548,136.548,0,0,0,.7,13.9c3.08,30.311,16.317,44.125,31.788,44.125s28.132-13.814,31.212-44.126a136.537,136.537,0,0,0,.7-13.9l.018-.414.009-.1,2.278-29.717Z" transform="translate(363.003 115.011)" fill="#e6e6e6"/>
    <path id="Path_571-237" data-name="Path 571" d="M288.464,699.637l-.009.1-.018.414a136.555,136.555,0,0,1-.7,13.9h-63a136.529,136.529,0,0,1-.7-13.9l-.036-.513Z" transform="translate(363.105 116.357)" fill="#fff"/>
    <path id="Path_572-238" data-name="Path 572" d="M996.892,695.05s-91.073-41.926-59.079-71S996.892,695.05,996.892,695.05Z" transform="translate(396.638 112.52)" fill="#e6e6e6"/>
    <path id="Path_573-239" data-name="Path 573" d="M993.024,706.875s-41.861-137.54,19.781-130.962S993.024,706.875,993.024,706.875Z" transform="translate(398.921 110.478)" fill="#e6e6e6"/>
    <path id="Path_574-240" data-name="Path 574" d="M963.256,689.289l1.757,23.008.028.4a105.7,105.7,0,0,0,.544,10.758c2.384,23.468,12.633,34.163,24.611,34.163s21.781-10.7,24.165-34.163a105.684,105.684,0,0,0,.544-10.758l.014-.321.007-.077,1.764-23.008Z" transform="translate(398.167 115.866)" fill="#e6e6e6"/>
    <path id="Path_575-241" data-name="Path 575" d="M1014.846,711.255l-.007.077-.014.321a105.684,105.684,0,0,1-.544,10.758H965.505a105.683,105.683,0,0,1-.544-10.758l-.028-.4Z" transform="translate(398.247 116.908)" fill="#fff"/>
    <path id="Path_576-242" data-name="Path 576" d="M451.762,328.343V287.926h-6.285v40.417a8.379,8.379,0,1,0,6.285,0Z" transform="translate(373.361 96.83)" fill="#e6e6e6"/>
    <path id="Path_577-243" data-name="Path 577" d="M471.643,739.546H428.7V217.926H411.94v521.62H369A38.755,38.755,0,0,0,330.241,778.3H510.4a38.755,38.755,0,0,0-38.755-38.755Z" transform="translate(368.144 93.51)" fill="#e6e6e6"/>
    <path id="Path_578-244" data-name="Path 578" d="M330.324,298.945H510.307L499.3,161.376a19.061,19.061,0,0,0-18.9-17.45H360.231a19.061,19.061,0,0,0-18.9,17.45Z" transform="translate(368.148 90)" fill="#6c63ff"/>
    <path id="Path_579-245" data-name="Path 579" d="M570.485,522.454h0a12.957,12.957,0,0,0-14.934,10.829l-5.067,33.254,17.241,4.573,12.633-30.984a12.957,12.957,0,0,0-9.872-17.673Z" transform="translate(378.59 107.945)" fill="#ffb9b9"/>
    <path id="Path_580-246" data-name="Path 580" d="M574.718,564.927c9.568,38.024,5.45,72.8-30.179,100.109-42.734-11.78-71.157-40.2-88.5-81.509a20.618,20.618,0,0,1,11.891-27.33h0a20.607,20.607,0,0,1,22.686,5.847l41.93,48.4,19.67-48.8Z" transform="translate(374.035 109.493)" fill="#6c63ff"/>
    <path id="Path_581-247" data-name="Path 581" d="M781.443,757.4c-39.02-2.073-63.26-15.471-69.13-42.945l6.285-11.522,71.953,32.778a10.064,10.064,0,0,1-.708,18.608Z" transform="translate(386.265 116.513)" fill="#e6e6e6"/>
    <path id="Path_582-248" data-name="Path 582" d="M753.521,758.054c-20.274-.614-39.771-.423-58.246.827a12.34,12.34,0,0,1-13.142-11.329l-1.109-13.865-15.711-25.138,13.617-13.617c22.883,22.791,47.979,41.934,77.785,53.314a5.375,5.375,0,0,1-3.193,9.807Z" transform="translate(384.036 116.134)" fill="#e6e6e6"/>
    <path id="Path_583-249" data-name="Path 583" d="M652.447,663.377C626.558,709.7,601.1,740.929,567.6,757.646c-41.2,13.6-71.32-4.418-94.792-41.373L540.9,671.233l9.951,9.951,90.182-68.626a11.515,11.515,0,0,1,16.2.36l76.921,94.451-9.427,15.711Z" transform="translate(374.906 112.077)" fill="#090814"/>
    <path id="Path_584-250" data-name="Path 584" d="M509.4,572.185l-35.613-54.466,8.379-15.712L529.3,551.236Z" transform="translate(540.995 257.736)" fill="#090814" opacity="0.798"/>
    <path id="Path_585-251" data-name="Path 585" d="M481.115,577.972l-39.8-13.617a49.433,49.433,0,0,0,7.332-31.423h32.47C479.268,548.914,478.991,564.073,481.115,577.972Z" transform="translate(373.412 108.45)" fill="#ffb9b9"/>
    <path id="Path_586-252" data-name="Path 586" d="M557.156,689.619c-5.967,2.45,3.448-7.028-2.195-4.329-27.275,13.05-56.131,23.638-75.939,42.421-46.289-31.433-89.193-129.062-33.518-171.778,19,11.121,35.98,19.079,35.613,0Z" transform="translate(372.362 109.541)" fill="#6c63ff"/>
    <path id="Path_587-253" data-name="Path 587" d="M542.538,628.892l-19.377-6.808-38.231,29.852-17.138-61.7c-1.189-4.279-3.115-2.11-5.88.862a20.6,20.6,0,0,0-34.568,14.2C425.3,650.054,438.8,687.915,472.36,716.876c43.895-9.4,62.523-39.055,70.178-77.51l-2.075-1.383Q541.61,633.526,542.538,628.892Z" transform="translate(372.74 110.949)" opacity="0.2"/>
    <path id="Path_589-254" data-name="Path 589" d="M380.285,441.121l32.593,38.318,48.89-57.7-33.034-40.081Z" transform="translate(536.56 252.028)" fill="#3f3d56"/>
    <path id="Path_590-255" data-name="Path 590" d="M610.368,566.721l-38.759-31.712c2.2-5.285,12.773-3.524,12.773-3.524l30.34,30.759a16.6,16.6,0,0,1,2.693,3.6h0Z" transform="translate(379.592 108.368)" fill="#f2f2f2"/>
    <path id="Path_591-256" data-name="Path 591" d="M614.5,564.566l-44.045-34.355-48.89,74L567.6,635.258c4.4,1.762,8.809-1.321,8.809-1.321l44.926-68.71Z" transform="translate(377.219 108.321)" fill="#3f3d56"/>
    <rect id="Rectangle_195" data-name="Rectangle 195" width="0.714" height="34.715" transform="matrix(0.584, -0.812, 0.812, 0.584, 952.756, 649.837)" fill="#6c63ff"/>
    <rect id="Rectangle_196" data-name="Rectangle 196" width="67.065" height="0.714" transform="matrix(0.552, -0.834, 0.834, 0.552, 944.741, 733.032)" fill="#6c63ff"/>
    <rect id="Rectangle_197" data-name="Rectangle 197" width="0.714" height="37.175" transform="translate(910.468 713.251) rotate(-53.656)" fill="#6c63ff"/>
    <rect id="Rectangle_198" data-name="Rectangle 198" width="67.078" height="0.714" transform="translate(909.507 705.278) rotate(-55.162)" fill="#6c63ff"/>
    <rect id="Rectangle_199" data-name="Rectangle 199" width="0.44" height="47.306" transform="translate(959.366 639.742) rotate(-47.455)" fill="#b3b3b3"/>
    <rect id="Rectangle_200" data-name="Rectangle 200" width="0.441" height="48.589" transform="translate(956.469 640.022) rotate(-48.561)" fill="#b3b3b3"/>
    <rect id="Rectangle_201" data-name="Rectangle 201" width="0.441" height="49.227" transform="matrix(0.64, -0.768, 0.768, 0.64, 954.197, 640.671)" fill="#b3b3b3"/>
    <path id="Path_592-257" data-name="Path 592" d="M557.28,593.2h0a12.956,12.956,0,0,0-18.135,3.382l-18.833,27.872,13.617,11.522L558.624,613.4a12.957,12.957,0,0,0-1.344-20.2Z" transform="translate(377.159 111.198)" fill="#ffb9b9"/>
    <path id="Path_593-258" data-name="Path 593" d="M542.538,633.367c-7.654,38.455-26.283,68.111-70.178,77.51C438.8,681.915,425.3,644.053,427.343,599.3A20.617,20.617,0,0,1,449.8,579.706h0a20.607,20.607,0,0,1,17.99,15.007l17.138,61.7,38.689-35.656Z" transform="translate(372.74 110.664)" fill="#6c63ff"/>
    <path id="Path_594-259" data-name="Path 594" d="M924.415,612.252H0v-2.285H924.828Z" transform="translate(518.523 262.856)" fill="#3f3d56"/>
    <path id="Path_595-260" data-name="Path 595" d="M619.907,235.433a2.1,2.1,0,0,0-2.095,2.095v163.4a2.1,2.1,0,0,0,2.095,2.095H756.073a2.1,2.1,0,0,0,2.095-2.095v-163.4a2.1,2.1,0,0,0-2.095-2.095Z" transform="translate(381.784 94.34)" fill="#e6e6e6"/>
    <path id="Path_596-261" data-name="Path 596" d="M633.313,386.051H741.2V250.933H633.313Z" transform="translate(382.519 95.075)" fill="#fff"/>
    <path id="Path_597-262" data-name="Path 597" d="M836.3,276.433a1.252,1.252,0,0,0-1.251,1.251v81.293a1.252,1.252,0,0,0,1.251,1.251h97.552a1.252,1.252,0,0,0,1.251-1.251V277.684a1.252,1.252,0,0,0-1.251-1.251Z" transform="translate(392.087 96.285)" fill="#e6e6e6"/>
    <path id="Path_598-263" data-name="Path 598" d="M844.305,285.687V350.1h80.668V285.687Z" transform="translate(392.526 96.724)" fill="#fff"/>
    <path id="Path_599-264" data-name="Path 599" d="M704.962,248.4h-38.1a5.225,5.225,0,0,1-4.535-7.856l19.049-32.994.048-.081a5.175,5.175,0,0,1,3.966-2.512l.028,0c.163-.015.328-.023.494-.023a5.184,5.184,0,0,1,4.535,2.619L709.5,240.546a5.237,5.237,0,0,1-4.535,7.856Zm-39.15-5.242a1.077,1.077,0,0,0,.144.529,1.03,1.03,0,0,0,.907.524h38.1a1.029,1.029,0,0,0,.907-.524,1.076,1.076,0,0,0,.144-.528,1.031,1.031,0,0,0-.144-.519L686.82,209.646a1.048,1.048,0,0,0-1.815,0L665.956,242.64A1.028,1.028,0,0,0,665.812,243.159Z" transform="translate(383.861 92.893)" fill="#e6e6e6"/>
    <circle id="Ellipse_91" data-name="Ellipse 91" cx="3.142" cy="3.142" r="3.142" transform="translate(1066.631 301.492)" fill="#e6e6e6"/>
    <path id="Path_600-265" data-name="Path 600" d="M893.737,280H873.081a2.833,2.833,0,0,1-2.459-4.259l10.328-17.888.026-.044a2.806,2.806,0,0,1,2.15-1.362h.015c.088-.008.178-.012.268-.012a2.811,2.811,0,0,1,2.459,1.42L896.2,275.741A2.84,2.84,0,0,1,893.737,280Zm-21.226-2.842a.582.582,0,0,0,.078.287.558.558,0,0,0,.492.284h20.656a.558.558,0,0,0,.492-.284.584.584,0,0,0,.078-.286.56.56,0,0,0-.078-.281L883.9,258.988a.568.568,0,0,0-.984,0l-10.328,17.888a.556.556,0,0,0-.078.281Z" transform="translate(393.756 95.336)" fill="#e6e6e6"/>
    <circle id="Ellipse_92" data-name="Ellipse 92" cx="1.704" cy="1.704" r="1.704" transform="translate(1275.461 353.757)" fill="#e6e6e6"/>
    <path id="Path_601-266" data-name="Path 601" d="M634.633,331.72a27.747,27.747,0,0,1,15.986-15.007,27.423,27.423,0,0,1,22.846,1.421c8.174,4.338,14.708,11.158,23.01,15.31a58.843,58.843,0,0,0,25.962,6.116A58.11,58.11,0,0,0,751.548,332a1.572,1.572,0,0,0-1.586-2.713,55.874,55.874,0,0,1-52.822.969c-8.328-4.367-14.927-11.418-23.411-15.509a30.249,30.249,0,0,0-23.285-1.307A31.261,31.261,0,0,0,631.6,330.884c-.762,1.872,2.276,2.686,3.03.835Z" transform="translate(382.432 97.958)" fill="#e6e6e6"/>
    <path id="Path_602-267" data-name="Path 602" d="M632.209,359.31a119.62,119.62,0,0,1,52.937.183c15.467,3.587,31.433,10.04,47.379,5.227,7.124-2.15,13.654-6.451,17.314-13.069.979-1.771-1.733-3.358-2.713-1.586-6.891,12.461-23.036,14.564-35.787,12.519-8.52-1.366-16.731-4.106-25.118-6.066a122.421,122.421,0,0,0-54.848-.239C629.4,356.721,630.236,359.751,632.209,359.31Z" transform="translate(382.373 99.74)" fill="#e6e6e6"/>
    <path id="Path_603-268" data-name="Path 603" d="M631.129,292.02a124.255,124.255,0,0,1,50.321,1.79c15.392,3.771,30.437,12.387,46.712,10.9,7.535-.689,14.995-3.46,20.113-9.224,1.339-1.508-.876-3.738-2.222-2.222-4.416,4.973-10.776,7.55-17.3,8.246-7.522.8-14.913-.756-22.073-2.97-7.925-2.451-15.624-5.556-23.682-7.582a127.261,127.261,0,0,0-52.7-1.966c-1.989.34-1.146,3.368.835,3.03Z" transform="translate(382.322 96.792)" fill="#e6e6e6"/>
    <path id="Path_604-269" data-name="Path 604" d="M857.737,284.8a54.78,54.78,0,0,1,14.373,26.8,54.1,54.1,0,0,1-11.7,45.941c-1.3,1.533.91,3.766,2.222,2.222a58.042,58.042,0,0,0,13.3-30.033,57.287,57.287,0,0,0-15.976-47.153c-1.418-1.446-3.64.776-2.222,2.222Z" transform="translate(393.141 96.554)" fill="#e6e6e6"/>
    <path id="Path_605-270" data-name="Path 605" d="M903.445,278.285c-9.63,7.063-15.021,18.463-15.78,30.255-.789,12.269,3.89,24.118,11.425,33.644a65.423,65.423,0,0,0,15.553,14.039c1.7,1.11,3.273-1.609,1.586-2.713-9.62-6.295-17.852-15.236-22.224-25.967a42.019,42.019,0,0,1-.091-32.2A34.4,34.4,0,0,1,905.031,281c1.614-1.184.048-3.912-1.586-2.713Z" transform="translate(394.578 96.358)" fill="#e6e6e6"/>
    <circle id="Ellipse_93" data-name="Ellipse 93" cx="14.664" cy="14.664" r="14.664" transform="translate(1062.442 376.907)" fill="#e6e6e6"/>
    <g id="Group_37" data-name="Group 37" transform="matrix(0.998, 0.07, -0.07, 0.998, 750.377, 536.361)">
      <ellipse id="Ellipse_66" data-name="Ellipse 66" cx="36.302" cy="36.302" rx="36.302" ry="36.302" transform="translate(62.71 40.889)" fill="#ffb9b9"/>
      <ellipse id="Ellipse_67" data-name="Ellipse 67" cx="32.115" cy="32.115" rx="32.115" ry="32.115" transform="translate(9.987 0)" fill="#090814"/>
      <path id="Path_417-271" data-name="Path 417" d="M14.4,30.033A32.118,32.118,0,0,0,63.986,13.17,32.118,32.118,0,1,1,1.338,0,32.106,32.106,0,0,0,14.4,30.033Z" transform="translate(0 28.676)" fill="#090814"/>
      <path id="Path_418-272" data-name="Path 418" d="M89.067,25.4C83.461,15.366,81.316,11.178,74.087,5.063c-6.393-5.4-14.256-6.983-20.6-1.869A38.2,38.2,0,1,0,76.146,33.77C81.66,33,83.554,26.181,89.067,25.4Z" transform="translate(52.075 33.338)" fill="#090814"/>
    </g>
  </g>
    </svg>`;

// Contenido del SVG para speedTest
const speedTestSvgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="615.81023" height="496.34176" viewBox="0 0 615.81023 496.34176" xmlns:xlink="http://www.w3.org/1999/xlink" role="img" artist="Katerina Limpitsouni" source="https://undraw.co/"><path d="M324.64754,460.43514c-53.30136,0-103.59888-16.74805-145.45451-48.43457l1.27675-1.57422c41.48818,31.40723,91.34394,48.00879,144.17776,48.00879,52.87527,0,102.76187-16.625,144.26773-48.07715l1.27776,1.57422c-41.87383,31.73047-92.20268,48.50293-145.54549,48.50293Z" fill="#3f3d56"/><g><path d="M561.55135,392.51577c2.06592,.12937,3.20768-2.43737,1.64468-3.93333l-.1555-.61819c.02047-.04951,.04105-.09897,.06178-.14839,2.08924-4.9818,9.16992-4.94742,11.24139,.04177,1.83859,4.42817,4.17942,8.86389,4.75579,13.54594,.25838,2.0668,.14213,4.17236-.31648,6.20047,4.30807-9.41059,6.57515-19.68661,6.57515-30.02077,0-2.59652-.14213-5.19301-.43275-7.78295-.239-2.11854-.56839-4.2241-.99471-6.31034-2.30575-11.2772-7.29852-22.01825-14.50012-30.98962-3.46197-1.89248-6.34906-4.85065-8.09295-8.39652-.62649-1.27891-1.11739-2.65462-1.34991-4.05618,.39398,.05168,1.48556-5.94866,1.18841-6.3168,.54906-.83317,1.53178-1.24733,2.13144-2.06034,2.98232-4.04341,7.0912-3.33741,9.23621,2.15727,4.58224,2.31266,4.62659,6.14806,1.81495,9.83683-1.78878,2.34682-2.03456,5.52233-3.60408,8.03478,.16151,.20671,.32944,.40695,.4909,.61366,2.96106,3.79788,5.52208,7.88002,7.68104,12.16859-.61017-4.76621,.29067-10.50822,1.82641-14.20959,1.74819-4.21732,5.02491-7.76915,7.91045-11.41501,3.46601-4.37924,10.57337-2.46806,11.18401,3.08332,.00591,.05375,.01166,.10745,.01731,.1612-.4286,.24178-.84849,.49867-1.25864,.76992-2.33949,1.54723-1.53096,5.17386,1.24107,5.60174l.06277,.00967c-.15503,1.54366-.41984,3.07444-.80734,4.57937,3.70179,14.31579-4.29011,19.5299-15.70147,19.76412-.25191,.12916-.49738,.25832-.74929,.38109,1.15617,3.25525,2.07982,6.59447,2.76441,9.97891,.61359,2.99043,1.03991,6.01317,1.27885,9.04888,.29715,3.83006,.27129,7.67959-.05168,11.50323l.01939-.13562c.82024-4.21115,3.10671-8.14462,6.4266-10.87028,4.94561-4.06264,11.93282-5.55869,17.26826-8.82425,2.56833-1.57196,5.85945,.45945,5.41121,3.43708l-.02182,.14261c-.79443,.32289-1.56947,.69755-2.31871,1.11733-.4286,.24184-.84848,.49867-1.25864,.76992-2.33949,1.54729-1.53096,5.17392,1.24107,5.6018l.06282,.00965c.0452,.00646,.08397,.01295,.12911,.01944-1.36282,3.23581-3.26168,6.23922-5.63854,8.82922-2.31463,12.49713-12.25603,13.68282-22.89022,10.04354h-.00648c-1.16259,5.06378-2.86128,10.01127-5.0444,14.72621h-18.02019c-.06463-.20022-.12274-.40692-.18089-.60717,1.6664,.10341,3.34571,.00649,4.98629-.29702-1.33701-1.64059-2.67396-3.29409-4.01097-4.93462-.03229-.0323-.05816-.0646-.08397-.09689-.67817-.8396-1.36282-1.67283-2.04099-2.51246l-.00036-.00102c-.04245-2.57755,.26652-5.14662,.87876-7.63984l.00057-.00035Z" fill="#f2f2f2"/><path d="M54.2995,392.51577c-2.06592,.12937-3.20768-2.43737-1.64468-3.93333l.1555-.61819c-.02047-.04951-.04105-.09897-.06178-.14839-2.08924-4.9818-9.16992-4.94742-11.24139,.04177-1.83859,4.42817-4.17942,8.86389-4.75579,13.54594-.25838,2.0668-.14213,4.17236,.31648,6.20047-4.30807-9.41059-6.57515-19.68661-6.57515-30.02077,0-2.59652,.14213-5.19301,.43275-7.78295,.239-2.11854,.56839-4.2241,.99471-6.31034,2.30575-11.2772,7.29852-22.01825,14.50012-30.98962,3.46197-1.89248,6.34906-4.85065,8.09295-8.39652,.62649-1.27891,1.11739-2.65462,1.34991-4.05618-.39398,.05168-1.48556-5.94866-1.18841-6.3168-.54906-.83317-1.53178-1.24733-2.13144-2.06034-2.98232-4.04341-7.0912-3.33741-9.23621,2.15727-4.58224,2.31266-4.62659,6.14806-1.81495,9.83683,1.78878,2.34682,2.03456,5.52233,3.60408,8.03478-.16151,.20671-.32944,.40695-.4909,.61366-2.96106,3.79788-5.52208,7.88002-7.68104,12.16859,.61017-4.76621-.29067-10.50822-1.82641-14.20959-1.74819-4.21732-5.02491-7.76915-7.91045-11.41501-3.46601-4.37924-10.57337-2.46806-11.18401,3.08332-.00591,.05375-.01166,.10745-.01731,.1612,.4286,.24178,.84849,.49867,1.25864,.76992,2.33949,1.54723,1.53096,5.17386-1.24107,5.60174l-.06277,.00967c.15503,1.54366,.41984,3.07444,.80734,4.57937-3.70179,14.31579,4.29011,19.5299,15.70147,19.76412,.25191,.12916,.49738,.25832,.74929,.38109-1.15617,3.25525-2.07982,6.59447-2.76441,9.97891-.61359,2.99043-1.03991,6.01317-1.27885,9.04888-.29715,3.83006-.27129,7.67959,.05168,11.50323l-.01939-.13562c-.82024-4.21115-3.10671-8.14462-6.4266-10.87028-4.94561-4.06264-11.93282-5.55869-17.26826-8.82425-2.56833-1.57196-5.85945,.45945-5.41121,3.43708l.02182,.14261c.79443,.32289,1.56947,.69755,2.31871,1.11733,.4286,.24184,.84848,.49867,1.25864,.76992,2.33949,1.54729,1.53096,5.17392-1.24107,5.6018l-.06282,.00965c-.0452,.00646-.08397,.01295-.12911,.01944,1.36282,3.23581,3.26168,6.23922,5.63854,8.82922,2.31463,12.49713,12.25603,13.68282,22.89022,10.04354h.00648c1.16259,5.06378,2.86128,10.01127,5.0444,14.72621h18.02019c.06463-.20022,.12274-.40692,.18089-.60717-1.6664,.10341-3.34571,.00649-4.98629-.29702,1.33701-1.64059,2.67396-3.29409,4.01097-4.93462,.03229-.0323,.05816-.0646,.08397-.09689,.67817-.8396,1.36282-1.67283,2.04099-2.51246l.00036-.00102c.04245-2.57755-.26652-5.14662-.87876-7.63984l-.00057-.00035Z" fill="#f2f2f2"/><path d="M150.66481,411.12457l-.84046,.98528c-32.8209-27.9919-51.64491-68.76902-51.64491-111.8759,0-39.26632,15.29047-76.18137,43.05439-103.94561,27.76424-27.76392,64.67929-43.05439,103.94561-43.05439s76.18137,15.29047,103.94561,43.05439c27.76392,27.76424,43.05439,64.67929,43.05439,103.94561,0,43.10688-18.824,83.884-51.64491,111.8759l-.84046-.98528" fill="#f2f2f2"/><path d="M472.42846,410.55227l-1.29785-1.52148c50.23682-42.84473,79.04883-105.25977,79.04883-171.23926,0-124.06543-100.93457-225-225-225S100.17944,113.72609,100.17944,237.79152c0,65.97949,28.81201,128.39453,79.04883,171.23926l-1.29785,1.52148c-50.68262-43.22559-79.75098-106.19434-79.75098-172.76074,0-60.63574,23.61182-117.64062,66.48535-160.51465C207.53882,34.40334,264.5437,10.79152,325.17944,10.79152s117.64062,23.61182,160.51465,66.48535c42.87354,42.87402,66.48535,99.87891,66.48535,160.51465,0,66.56641-29.06836,129.53516-79.75098,172.76074Z" fill="#3f3d56"/><path d="M395,410.15176c0,.66003,.53003,1.19,1.19006,1.19h218.28998c.65997,0,1.19-.52997,1.19-1.19,0-.65997-.53003-1.19-1.19-1.19h-218.28998c-.66003,0-1.19006,.53003-1.19006,1.19Z" fill="#ccc"/><rect x="324.17944" y="11.79152" width="2" height="69.40186" fill="#3f3d56"/><rect x="100.47876" y="234.4927" width="69.40137" height="2" fill="#3f3d56"/><rect x="197.17929" y="59.79182" width="2.00031" height="69.40126" transform="translate(-15.10394 146.5896) rotate(-39.21836)" fill="#3f3d56"/><rect x="135.47831" y="349.49243" width="69.40225" height="1.99955" transform="translate(-183.31398 186.63791) rotate(-39.23231)" fill="#3f3d56"/><rect x="480.47876" y="234.4927" width="69.40137" height="2" fill="#3f3d56"/><rect x="417.47881" y="93.4923" width="69.40126" height="2.00031" transform="translate(93.08822 385.09281) rotate(-50.78538)" fill="#3f3d56"/><rect x="479.17967" y="315.79108" width="1.99955" height="69.40225" transform="translate(-94.96923 500.89529) rotate(-50.78127)" fill="#3f3d56"/><circle cx="325.17944" cy="230.79152" r="28" fill="#3f3d56"/><circle cx="454.17944" cy="327.79152" r="10" fill="#3f3d56"/><circle cx="476.17944" cy="237.79152" r="10" fill="#3f3d56"/><circle cx="428.17944" cy="121.79152" r="10" fill="#3f3d56"/><circle cx="324.17944" cy="83.79152" r="10" fill="#3f3d56"/><circle cx="221.17944" cy="121.79152" r="10" fill="#3f3d56"/><circle cx="170.17944" cy="234.79152" r="10" fill="#3f3d56"/><circle cx="198.17944" cy="326.79152" r="10" fill="#3f3d56"/><g><circle cx="270.2406" cy="232.83384" r="10" fill="#3f3d56"/><rect x="270.43272" y="220.3559" width="238" height="14" rx="6.99999" ry="6.99999" transform="translate(-9.42125 16.96564) rotate(-2.46588)" fill="#6c63ff"/></g><g><g><polygon points="402.06744 487.72083 390.40451 487.71968 384.85639 442.73359 402.06981 442.73477 402.06744 487.72083" fill="#a0616a"/><path d="M362.1088,487.45625h0c-.36312,.61157-.55475,2.58554-.55475,3.29679h0c0,2.18618,1.77224,3.95842,3.95841,3.95842h36.11873c1.49141,0,2.70044-1.20903,2.70044-2.70044v-1.50374s1.78678-4.5195-1.89188-10.09004c0,0-4.57205,4.36184-11.40385-2.46996l-2.01463-3.64964-14.58321,10.66537-8.08325,.99497c-1.76842,.21768-3.33634-.03379-4.246,1.49828Z" fill="#2f2e41"/></g><g><polygon points="463.4814 487.72083 451.81847 487.71968 446.27035 442.73359 463.48378 442.73477 463.4814 487.72083" fill="#a0616a"/><path d="M423.52277,487.45625h0c-.36312,.61157-.55475,2.58554-.55475,3.29679h0c0,2.18618,1.77224,3.95842,3.95841,3.95842h36.11873c1.49141,0,2.70044-1.20903,2.70044-2.70044v-1.50374s1.78678-4.5195-1.89188-10.09004c0,0-4.57205,4.36184-11.40385-2.46996l-2.01463-3.64964-14.58321,10.66537-8.08325,.99497c-1.76842,.21768-3.33634-.03379-4.246,1.49828Z" fill="#2f2e41"/></g><g><polygon points="490.59375 125.59096 491.82822 178.42488 480.39329 225.97719 469.74736 222.43943 472.8483 179.12023 470.12028 120.74886 490.59375 125.59096" fill="#a0616a"/><ellipse cx="473.29779" cy="232.50842" rx="12.46646" ry="7.40196" transform="translate(175.32063 667.57229) rotate(-81.75525)" fill="#a0616a"/><path d="M463.68043,77.79459s19.6212-.04457,22.93474,11.45262c3.44537,11.95459,8.94147,56.54175,6.56427,56.54431l-24.49678,3.09609-5.00223-71.09302Z" fill="#6c63ff"/></g><g><polygon points="387.85382 131.22174 377.04162 182.95223 355.09297 226.65848 345.53042 220.79255 358.40082 179.31337 375.01781 121.85088 387.85382 131.22174" fill="#a0616a"/><ellipse cx="346.69816" cy="231.40511" rx="12.46646" ry="7.40196" transform="translate(4.79208 469.83365) rotate(-68.61132)" fill="#a0616a"/><path d="M384.3572,79.9219s10.72949,4.78494,13.72961,16.36786c2.72899,10.53624,9.4767,56.90111-10.34875,54.72461l-25-2c-.17749-24.60782,10.44592-47.80939,21.61914-69.09247Z" fill="#6c63ff"/></g><path d="M381.17944,230.79152l-4,36,2,101.15748,4,94.84252h21.15748l23.84252-173,15.46457,173h24.56693l6.9685-117s5-109-4-118-90,3-90,3Z" fill="#2f2e41"/><path d="M447.67944,59.29152h-32.75984l-7.24016,10s-14,2-23,11l-1,96-6.5,62.77559,97.99213-2.77559-5.99213-34.5,3.99213-121.08661s-10.49213-12.41339-17.49213-10.41339l-8-11Z" fill="#6c63ff"/><circle cx="422.98496" cy="29.43287" r="24.51203" fill="#a0616a"/><path d="M444.04408,6.6077c-2.74206-2.41502-6.50558-3.8053-10.09628-3.5589-2.17629,.14934-4.29025-.53512-6.22218-1.54811-.13079-.06858-.26435-.13102-.39973-.18697-1.21846-.50344-2.57215-.55985-3.89016-.52791-2.40222,.05825-5.24269-2.35068-7.1234,.99007-7.11929-1.34074-7.77645,2.79638-11.08955,5.23427-.93863-.55372-7.01061,.45501-7.64972,1.45128-.4867,.75869-.82503,1.53165-1.05412,2.28222-.14695,.48147,.74148,2.23811,.6741,2.69148s-1.09058-.39651-1.09904,.00943c-.02266,1.08661,.12876,1.96862,.25613,2.46052,.32518,1.25545-3.00822-.35294-4.1022,.34371-1.09395,.69671,.02135,3.92015-1.04853,4.65322-1.27653,.87459-.43124,1.84131,.68136,2.98442,.76679,.78781,1.66054,1.65939,2.07422,2.64231,1.01388,2.40925-4.55709,4.54409-1.99327,4.03501,2.64623-.52542,3.509,3.5932,5.73539,2.06952,5.03659-3.44685,4.85454-3.16402,9.25037,1.06975,1.22055,1.1756,3.618-3.42816,5.23198-2.91151,3.04125,.97362,5.52594,4.23654,7.53389,9.16891,.28416,.69802-2.41008,12.08769-2.53389,12.83109-.28844,1.73188,7.77557-2.17608,7.7541-.28698-.02837,2.49297,4.40323-.6495,5.67868,1.53554,.16025-.19913,9.14997-4.28742,9.58081-4.60494l6.22865-6.02053c4.08306-6.98734,5.64212-15.41451,4.32908-23.40014-.82699-5.02954-2.8816-10.03798-6.70668-13.40676Z" fill="#2f2e41"/></g><path d="M324,495.15176c0,.66003,.53003,1.19,1.19006,1.19h218.28998c.65997,0,1.19-.52997,1.19-1.19,0-.65997-.53003-1.19-1.19-1.19h-218.28998c-.66003,0-1.19006,.53003-1.19006,1.19Z" fill="#ccc"/><path d="M0,410.15176c0,.66003,.53003,1.19,1.19006,1.19H219.48004c.65997,0,1.19-.52997,1.19-1.19,0-.65997-.53003-1.19-1.19-1.19H1.19006c-.66003,0-1.19006,.53003-1.19006,1.19Z" fill="#ccc"/></g></svg>`;


export default function Education() {
  const navigation = useNavigation<any>();
  const [completedVideos, setCompletedVideos] = useState<Set<string>>(new Set());
  const [completedShorts, setCompletedShorts] = useState<Set<string>>(new Set());
  const [completedPodcasts, setCompletedPodcasts] = useState<Set<string>>(new Set());
  const [completedPapers, setCompletedPapers] = useState<Set<string>>(new Set());
  const videosRef = useRef<ScrollView | null>(null);
  const shortsRef = useRef<ScrollView | null>(null);
  const podcastsRef = useRef<ScrollView | null>(null);
  const papersRef = useRef<ScrollView | null>(null);
  const [offsets, setOffsets] = useState({ videos: 0, shorts: 0, podcasts: 0, papers: 0 });
  const ITEM_STEP = 232; // MediaCard width (220) + gap (12)

  useEffect(() => {
    (async () => {
      setCompletedVideos(await getCompleted('videos'));
      setCompletedShorts(await getCompleted('shorts'));
      setCompletedPodcasts(await getCompleted('podcasts'));
      setCompletedPapers(await getCompleted('papers'));
    })();
  }, []);

  const sections = useMemo(() => ({
    videos: [...youtubeVideosEs, ...youtubeVideosEn],
    shorts: [...youtubeShortsEs, ...youtubeShortsEn],
    podcasts: [...spotifyPodcastsEs, ...spotifyPodcastsEn],
    papers: [...pdfPapers],
  }), []);

  const progress = {
    videos: { done: completedVideos.size, total: sections.videos.length },
    shorts: { done: completedShorts.size, total: sections.shorts.length },
    podcasts: { done: completedPodcasts.size, total: sections.podcasts.length },
    papers: { done: completedPapers.size, total: sections.papers.length },
  } as const;

  const handleToggle = async (section: SectionKey, id: string) => {
    const updated = await toggleCompleted(section, id);
    if (section === 'videos') setCompletedVideos(new Set(updated));
    if (section === 'shorts') setCompletedShorts(new Set(updated));
    if (section === 'podcasts') setCompletedPodcasts(new Set(updated));
    if (section === 'papers') setCompletedPapers(new Set(updated));
  };

  const openMediaItem = async (item: MediaItem) => {
    try {
      // Si es un podcast de Spotify
      if (item.deepLink || item.webLink) {
        const supported = item.deepLink ? await Linking.canOpenURL(item.deepLink) : false;
        if (supported && item.deepLink) {
          await Linking.openURL(item.deepLink);
        } else if (item.webLink) {
          await Linking.openURL(item.webLink);
        } else {
          Alert.alert("No se puede abrir", "Ninguna URL válida encontrada.");
        }
        return;
      }

      // Si es YouTube, PDFs o cualquier otro recurso con `url`
      if (item.url) {
        const supported = await Linking.canOpenURL(item.url);
        if (supported) {
          await Linking.openURL(item.url);
        } else {
          Alert.alert("No se puede abrir", "URL no soportada");
        }
        return;
      }

      Alert.alert("No se puede abrir", "Este recurso no tiene un enlace válido.");
    } catch (error) {
      console.error("Error al abrir enlace:", error);
      Alert.alert("Error", "No se pudo abrir el enlace");
    }
  };



  const scrollBy = (ref: React.RefObject<ScrollView | null>, section: keyof typeof offsets, dir: 1 | -1) => {
    const next = Math.max(0, offsets[section] + dir * ITEM_STEP);
    (ref.current as any)?.scrollTo?.({ x: next, animated: true });
    setOffsets((s) => ({ ...s, [section]: next }));
  };

  // Función para abrir PDFs locales
  const openDocument = async (fileName: string) => {
    try {
      // Información de los PDFs desde GitHub
      const articleInfo = {
        'Dopamina & Cerebro.pdf': {
          title: 'Dopamina & Cerebro',
          subtitle: 'Reprograma tu cerebro: la verdad sobre la dopamina y el porno',
          description: 'Explora la neurociencia detrás de la dopamina y cómo afecta tu cerebro y comportamiento.',
          pdfUrl: 'https://raw.githubusercontent.com/ranchal88/commit/main/Dopamina%20%26%20Cerebro.pdf',
          color: '#4ADE80'
        },
        'Hábitos & Rutina.pdf': {
          title: 'Hábitos & Rutina',
          subtitle: 'Hábitos y rutina: cómo se forman los hábitos',
          description: 'Guía completa para desarrollar hábitos saludables y crear rutinas que transformen tu vida.',
          pdfUrl: 'https://raw.githubusercontent.com/ranchal88/commit/main/H%C3%A1bitos%20%26%20Rutina.pdf',
          color: '#6C63FF'
        },
        'Energía & Productividad.pdf': {
          title: 'Energía & Productividad',
          subtitle: 'De espectador a creador: cómo recuperar tu energía y foco',
          description: 'Consejos prácticos para maximizar tu energía y productividad.',
          pdfUrl: 'https://raw.githubusercontent.com/ranchal88/commit/main/Energ%C3%ADa%20%26%20Productividad.pdf',
          color: '#FFB800'
        },
        'Sexualidad Sana.pdf': {
          title: 'Sexualidad Sana',
          subtitle: 'Más allá de la pantalla: construir una sexualidad real y consciente',
          description: 'Información sobre bienestar sexual y relaciones saludables.',
          pdfUrl: 'https://raw.githubusercontent.com/ranchal88/commit/main/Sexualidad%20Sana.pdf',
          color: '#FF6B6B'
        },
        'Caving Surfing.pdf': {
          title: 'Caving Surfing',
          subtitle: 'Surfear la ola: técnicas para dominar tus cravings',
          description: 'Aventuras y deportes extremos que desafían tus límites.',
          pdfUrl: 'https://raw.githubusercontent.com/ranchal88/commit/main/Caving%20Surfing.pdf',
          color: '#00D4FF'
        },
        'Beneficios del Cambio.pdf': {
          title: 'Beneficios del Cambio',
          subtitle: 'Tu mejor versión: beneficios reales de dejar el porno',
          description: 'Cómo adaptarse a los cambios y transformar tu vida.',
          pdfUrl: 'https://raw.githubusercontent.com/ranchal88/commit/main/Beneficios%20del%20Cambio.pdf',
          color: '#9C27B0'
        }
      };

      const article = articleInfo[fileName as keyof typeof articleInfo];

      if (article) {
        // Navegar a la pantalla de PDF con la URL
        navigation.navigate('PDFViewer', {
          title: article.title,
          subtitle: article.subtitle,
          description: article.description,
          pdfUrl: article.pdfUrl,
          color: article.color
        });
      } else {
        Alert.alert("Error", "Artículo no encontrado.");
      }

    } catch (error) {
      console.error("Error al abrir el documento:", error);
      Alert.alert("Error", "No se pudo abrir el PDF.");
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header: logo izquierda, título "Recursos" */}
      <View style={styles.header}>
        <Image source={require('../assets/logo.png')} style={styles.logo} resizeMode="contain" />
        <View style={styles.headerActions}>
          <View style={styles.titleContainer}>
            <MaterialCommunityIcons name="book-open-variant" size={18} color={colors.white} style={{ marginRight: spacing.sm }} />
            <Text style={styles.headerTitle}>Recursos</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('Home')} style={styles.backButton} accessibilityLabel="Volver a Home">
            <MaterialCommunityIcons name="home" size={20} color={colors.white} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scrollContainer}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        scrollEnabled={true}
        bounces={false}
        overScrollMode="never"
      >

        {/* Secciones con carruseles horizontales */}
        <View style={{ paddingTop: 12 }}>
          {/* Videos de YouTube */}
          <SectionHeader title="Videos de YouTube" done={progress.videos.done} total={progress.videos.total} icon="youtube" />
          <CarouselArrows onLeft={() => scrollBy(videosRef, 'videos', -1)} onRight={() => scrollBy(videosRef, 'videos', 1)} />
          <ScrollView ref={videosRef} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 8 }}>
            {sections.videos.map((item) => (
              <MediaCard
                key={`video-${item.id}`}
                title={item.title}
                thumbnail={item.thumbnail}
                language={item.language}
                completed={completedVideos.has(item.id)}
                onToggleCompleted={() => handleToggle('videos', item.id)}
                onOpen={() => openMediaItem(item)}
              />
            ))}
          </ScrollView>

          {/* Shorts de YouTube */}
          <SectionHeader title="Shorts de YouTube" done={progress.shorts.done} total={progress.shorts.total} icon="youtube" />
          <CarouselArrows onLeft={() => scrollBy(shortsRef, 'shorts', -1)} onRight={() => scrollBy(shortsRef, 'shorts', 1)} />
          <ScrollView ref={shortsRef} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 8 }}>
            {sections.shorts.map((item) => (
              <MediaCard
                key={`short-${item.id}`}
                title={item.title}
                thumbnail={item.thumbnail}
                language={item.language}
                completed={completedShorts.has(item.id)}
                onToggleCompleted={() => handleToggle('shorts', item.id)}
                onOpen={() => openMediaItem(item)}
              />
            ))}
          </ScrollView>

          {/* Podcasts de Spotify */}
          <SectionHeader title="Podcasts de Spotify" done={progress.podcasts.done} total={progress.podcasts.total} icon="spotify" />
          <CarouselArrows onLeft={() => scrollBy(podcastsRef, 'podcasts', -1)} onRight={() => scrollBy(podcastsRef, 'podcasts', 1)} />
          <ScrollView ref={podcastsRef} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 8 }}>
            {sections.podcasts.map((item) => (
              <MediaCard
                key={`pod-${item.id}`}
                title={item.title}
                thumbnail={
                  item.thumbnail ||
                  'https://developer.spotify.com/images/brand-assets/spotify-icon-green.png'
                }
                completed={completedPodcasts.has(item.id)}
                onToggleCompleted={() => handleToggle('podcasts', item.id)}
                onOpen={() => openMediaItem(item)}
              />

            ))}
          </ScrollView>

          {/* Papers y PDFs */}
          <SectionHeader title="Papers y PDFs" done={progress.papers.done} total={progress.papers.total} icon="file-document-outline" />
          <CarouselArrows onLeft={() => scrollBy(papersRef, 'papers', -1)} onRight={() => scrollBy(papersRef, 'papers', 1)} />
          <ScrollView ref={papersRef} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 8 }}>
            {sections.papers.map((item) => (
              <MediaCard
                key={`pdf-${item.id}`}
                title={item.title}
                completed={completedPapers.has(item.id)}
                onToggleCompleted={() => handleToggle('papers', item.id)}
                onOpen={() => openMediaItem(item)}
                isPdf={item.isPdf}
                pdfColor={item.pdfColor}
                pdfIcon={item.pdfIcon}
              />
            ))}
          </ScrollView>
        </View>


      </ScrollView>
    </View>
  );
}

// Componente GradientText para el texto con gradiente
function GradientText({ text, textStyle }: { text: string; textStyle: any }) {
  return (
    <MaskedView maskElement={<Text style={[textStyle, { backgroundColor: 'transparent' }]}>{text}</Text>}>
      <LinearGradient colors={["#257876", "#4ADE80", "#FFFFFF"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
        <Text style={[textStyle, { opacity: 0 }]}> {text} </Text>
      </LinearGradient>
    </MaskedView>
  );
}

function SectionHeader({ title, done, total, icon }: { title: string; done: number; total: number; icon?: string }) {
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  return (
    <View style={{ paddingHorizontal: 16, paddingVertical: 10 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          {icon && (
            <MaterialCommunityIcons name={icon as any} size={20} color="#fff" style={{ marginRight: 8 }} />
          )}
          <Text style={{ color: '#fff', fontSize: 16, fontWeight: '700' }}>{title}</Text>
        </View>
        <Text style={{ color: '#bbb', fontSize: 12 }}>{done}/{total} ({pct}%)</Text>
      </View>
      <View style={{ height: 6, backgroundColor: '#1a1a1a', borderRadius: 999 }}>
        <View style={{ height: 6, width: `${pct}%`, backgroundColor: '#6C63FF', borderRadius: 999 }} />
      </View>
    </View>
  );
}

function CarouselArrows({ onLeft, onRight }: { onLeft: () => void; onRight: () => void }) {
  return (
    <View style={{ position: 'relative', height: 0 }}>
      <TouchableOpacity onPress={onLeft} activeOpacity={0.8} style={{ position: 'absolute', left: 4, top: 8, width: 32, height: 32, borderRadius: 16, backgroundColor: '#111', borderColor: '#333', borderWidth: 1, alignItems: 'center', justifyContent: 'center', zIndex: 10 }}>
        <MaterialCommunityIcons name="chevron-left" size={22} color="#fff" />
      </TouchableOpacity>
      <TouchableOpacity onPress={onRight} activeOpacity={0.8} style={{ position: 'absolute', right: 4, top: 8, width: 32, height: 32, borderRadius: 16, backgroundColor: '#111', borderColor: '#333', borderWidth: 1, alignItems: 'center', justifyContent: 'center', zIndex: 10 }}>
        <MaterialCommunityIcons name="chevron-right" size={22} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

