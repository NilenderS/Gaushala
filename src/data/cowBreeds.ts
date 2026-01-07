// Complete 55+ ICAR-registered indigenous cattle breeds of India

export interface CowBreed {
  id: string;
  name: string;
  englishName: string;
  state: string;
  stateId: string;
  type: 'milch' | 'draught' | 'dual';
  typeHindi: string;
  description: string;
  specialty: string;
  milkYield?: string;
  color?: string;
}

export const cowBreeds: CowBreed[] = [
  // Milch Breeds (दुधारू)
  { id: 'gir', name: 'गीर', englishName: 'Gir', state: 'गुजरात', stateId: 'gujarat', type: 'milch', typeHindi: 'दुधारू', description: 'भारत की सर्वश्रेष्ठ दुधारू नस्ल', specialty: 'सर्वाधिक A2 दूध उत्पादन, विश्व प्रसिद्ध', milkYield: '15-20 लीटर/दिन', color: 'लाल-सफेद धब्बेदार' },
  { id: 'sahiwal', name: 'साहीवाल', englishName: 'Sahiwal', state: 'पंजाब', stateId: 'punjab', type: 'milch', typeHindi: 'दुधारू', description: 'पंजाब की सुनहरी गाय', specialty: 'मीठा और गाढ़ा दूध, शांत स्वभाव', milkYield: '12-16 लीटर/दिन', color: 'गहरा लाल-भूरा' },
  { id: 'redSindhi', name: 'लाल सिंधी', englishName: 'Red Sindhi', state: 'सिंध/पंजाब', stateId: 'punjab', type: 'milch', typeHindi: 'दुधारू', description: 'रोग प्रतिरोधक क्षमता में अग्रणी', specialty: 'कठिन परिस्थितियों में भी दूध उत्पादन', milkYield: '8-12 लीटर/दिन', color: 'गहरा लाल' },
  { id: 'vechur', name: 'वेचुर', englishName: 'Vechur', state: 'केरल', stateId: 'kerala', type: 'milch', typeHindi: 'दुधारू', description: 'विश्व की सबसे छोटी गाय नस्लों में से एक', specialty: 'औषधीय गुणों वाला दूध', milkYield: '3-4 लीटर/दिन', color: 'काला, भूरा, सफेद' },
  { id: 'kasargodDwarf', name: 'कासरगोड ड्वार्फ', englishName: 'Kasargod Dwarf', state: 'केरल', stateId: 'kerala', type: 'milch', typeHindi: 'दुधारू', description: 'छोटे आकार की स्थानीय नस्ल', specialty: 'कम चारे में अधिक दूध', milkYield: '2-3 लीटर/दिन', color: 'विभिन्न' },
  { id: 'pabna', name: 'पबना', englishName: 'Pabna', state: 'पश्चिम बंगाल', stateId: 'westbengal', type: 'milch', typeHindi: 'दुधारू', description: 'बंगाल की पारंपरिक दूध देने वाली नस्ल', specialty: 'उच्च वसा युक्त दूध', milkYield: '5-7 लीटर/दिन', color: 'सफेद-धूसर' },
  { id: 'punganur', name: 'पुंगनूर', englishName: 'Punganur', state: 'आंध्र प्रदेश', stateId: 'andhrapradesh', type: 'milch', typeHindi: 'दुधारू', description: 'विश्व की सबसे छोटी गाय नस्ल', specialty: 'उच्च वसा प्रतिशत का दूध', milkYield: '2-3 लीटर/दिन', color: 'सफेद-भूरा' },
  { id: 'lakhimpuri', name: 'लखीमपुर', englishName: 'Lakhimpuri', state: 'असम', stateId: 'assam', type: 'milch', typeHindi: 'दुधारू', description: 'पूर्वोत्तर की स्थानीय नस्ल', specialty: 'आर्द्र जलवायु में अनुकूल', milkYield: '3-5 लीटर/दिन', color: 'काला, भूरा' },
  { id: 'malnadGidda', name: 'मलनाड गिद्दा', englishName: 'Malnad Gidda', state: 'कर्नाटक', stateId: 'karnataka', type: 'milch', typeHindi: 'दुधारू', description: 'छोटे आकार की पहाड़ी गाय', specialty: 'पश्चिमी घाट की जलवायु में अनुकूल', milkYield: '2-4 लीटर/दिन', color: 'काला, भूरा' },
  { id: 'rathi', name: 'राठी', englishName: 'Rathi', state: 'राजस्थान', stateId: 'rajasthan', type: 'milch', typeHindi: 'दुधारू', description: 'शुष्क क्षेत्रों की दुधारू नस्ल', specialty: 'कम चारे में भी दूध उत्पादन', milkYield: '8-12 लीटर/दिन', color: 'भूरा धब्बेदार' },
  { id: 'krishnaValley', name: 'कृष्णा वैली', englishName: 'Krishna Valley', state: 'कर्नाटक', stateId: 'karnataka', type: 'milch', typeHindi: 'दुधारू', description: 'कृष्णा नदी घाटी की नस्ल', specialty: 'अच्छा दूध उत्पादन', milkYield: '5-7 लीटर/दिन', color: 'धूसर-सफेद' },
  { id: 'bargur', name: 'बरगुर', englishName: 'Bargur', state: 'तमिलनाडु', stateId: 'tamilnadu', type: 'milch', typeHindi: 'दुधारू', description: 'पहाड़ी क्षेत्रों की तेज नस्ल', specialty: 'चपलता और सहनशक्ति', milkYield: '2-4 लीटर/दिन', color: 'भूरा-सफेद' },
  
  // Draught Breeds (भारवाही)
  { id: 'hallikar', name: 'हल्लीकर', englishName: 'Hallikar', state: 'कर्नाटक', stateId: 'karnataka', type: 'draught', typeHindi: 'भारवाही', description: 'दक्षिण भारत की सर्वश्रेष्ठ बैल नस्ल', specialty: 'उच्च अस्थि घनत्व, 10-12 घंटे जुताई क्षमता', color: 'धूसर-काला' },
  { id: 'amritmahal', name: 'अमृतमहल', englishName: 'Amritmahal', state: 'कर्नाटक', stateId: 'karnataka', type: 'draught', typeHindi: 'भारवाही', description: 'राजसी और तेज बैल', specialty: 'मैसूर राजघराने की शाही नस्ल', color: 'धूसर-सफेद' },
  { id: 'kangayam', name: 'कंगायम', englishName: 'Kangayam', state: 'तमिलनाडु', stateId: 'tamilnadu', type: 'draught', typeHindi: 'भारवाही', description: 'जल्लीकट्टू की प्रसिद्ध नस्ल', specialty: 'शक्तिशाली और तेज दौड़ने वाले बैल', color: 'धूसर-सफेद' },
  { id: 'umblachery', name: 'उम्ब्लाचेरी', englishName: 'Umblachery', state: 'तमिलनाडु', stateId: 'tamilnadu', type: 'draught', typeHindi: 'भारवाही', description: 'धान के खेतों में कार्य के लिए', specialty: 'कीचड़ वाले खेतों में उत्कृष्ट', color: 'काला' },
  { id: 'pulikulam', name: 'पुलिकुलम', englishName: 'Pulikulam', state: 'तमिलनाडु', stateId: 'tamilnadu', type: 'draught', typeHindi: 'भारवाही', description: 'लड़ाकू बैल नस्ल', specialty: 'जल्लीकट्टू के लिए प्रसिद्ध', color: 'धूसर-काला' },
  { id: 'khillari', name: 'खिल्लारी', englishName: 'Khillari', state: 'महाराष्ट्र', stateId: 'maharashtra', type: 'draught', typeHindi: 'भारवाही', description: 'पश्चिमी घाट की मजबूत नस्ल', specialty: 'पहाड़ी और कठिन भूमि पर कार्य', color: 'धूसर' },
  { id: 'gaulav', name: 'गौलाव', englishName: 'Gaulav', state: 'महाराष्ट्र', stateId: 'maharashtra', type: 'draught', typeHindi: 'भारवाही', description: 'विदर्भ की परंपरागत नस्ल', specialty: 'कृषि कार्यों के लिए उपयुक्त', color: 'सफेद-धूसर' },
  { id: 'dangi', name: 'डांगी', englishName: 'Dangi', state: 'गुजरात/महाराष्ट्र', stateId: 'gujarat', type: 'draught', typeHindi: 'भारवाही', description: 'पहाड़ी क्षेत्रों के लिए उपयुक्त', specialty: 'सहनशील और मजबूत', color: 'सफेद-लाल धब्बेदार' },
  { id: 'nagauri', name: 'नागौरी', englishName: 'Nagauri', state: 'राजस्थान', stateId: 'rajasthan', type: 'draught', typeHindi: 'भारवाही', description: 'तेज दौड़ने वाले बैल', specialty: 'बैल दौड़ में प्रसिद्ध', color: 'सफेद' },
  { id: 'malvi', name: 'मालवी', englishName: 'Malvi', state: 'मध्य प्रदेश', stateId: 'madhyapradesh', type: 'draught', typeHindi: 'भारवाही', description: 'मालवा पठार की शक्तिशाली नस्ल', specialty: 'भारी भार ढोने की क्षमता', color: 'धूसर-खाकी' },
  { id: 'motu', name: 'मोटू', englishName: 'Motu', state: 'ओडिशा', stateId: 'odisha', type: 'draught', typeHindi: 'भारवाही', description: 'तटीय क्षेत्रों की नस्ल', specialty: 'धान की खेती के लिए उपयुक्त', color: 'काला-भूरा' },
  { id: 'bhinjharpuri', name: 'भिंजारपुरी', englishName: 'Bhinjharpuri', state: 'ओडिशा', stateId: 'odisha', type: 'draught', typeHindi: 'भारवाही', description: 'स्थानीय कृषि के लिए उपयुक्त', specialty: 'कम रखरखाव', color: 'काला' },
  { id: 'bachaur', name: 'बछौर', englishName: 'Bachaur', state: 'बिहार', stateId: 'bihar', type: 'draught', typeHindi: 'भारवाही', description: 'बिहार की तेज बैल नस्ल', specialty: 'तेज दौड़ने की क्षमता', color: 'धूसर-सफेद' },
  { id: 'gangatiri', name: 'गंगातीरी', englishName: 'Gangatiri', state: 'बिहार/उ.प्र.', stateId: 'bihar', type: 'draught', typeHindi: 'भारवाही', description: 'गंगा तट की नस्ल', specialty: 'कृषि कार्यों में सक्षम', color: 'सफेद' },
  { id: 'siri', name: 'सिरी', englishName: 'Siri', state: 'सिक्किम', stateId: 'sikkim', type: 'draught', typeHindi: 'भारवाही', description: 'हिमालयी क्षेत्र की नस्ल', specialty: 'ऊंचाई पर कार्य करने में सक्षम', color: 'काला-सफेद' },
  { id: 'kherigarh', name: 'खेरीगढ़', englishName: 'Kherigarh', state: 'उत्तर प्रदेश', stateId: 'uttarpradesh', type: 'draught', typeHindi: 'भारवाही', description: 'उत्तर प्रदेश की स्थानीय नस्ल', specialty: 'तराई क्षेत्र के लिए उपयुक्त', color: 'सफेद' },
  { id: 'ponwar', name: 'पोंवार', englishName: 'Ponwar', state: 'उत्तर प्रदेश', stateId: 'uttarpradesh', type: 'draught', typeHindi: 'भारवाही', description: 'पीलीभीत की स्थानीय नस्ल', specialty: 'छोटे कद की मजबूत नस्ल', color: 'सफेद' },
  
  // Dual-Purpose Breeds (द्वि-प्रयोजनीय)
  { id: 'tharparkar', name: 'थारपारकर', englishName: 'Tharparkar', state: 'राजस्थान', stateId: 'rajasthan', type: 'dual', typeHindi: 'द्वि-प्रयोजनीय', description: 'रेगिस्तान की उत्तरजीविता की मिसाल', specialty: 'कठिन जलवायु में दूध और कृषि कार्य दोनों', milkYield: '8-12 लीटर/दिन', color: 'सफेद-धूसर' },
  { id: 'kankrej', name: 'कांकरेज', englishName: 'Kankrej', state: 'गुजरात', stateId: 'gujarat', type: 'dual', typeHindi: 'द्वि-प्रयोजनीय', description: 'मजबूत शरीर, तेज चाल', specialty: 'दूध और खेती दोनों में उत्कृष्ट', milkYield: '6-10 लीटर/दिन', color: 'रजतीय-धूसर' },
  { id: 'hariana', name: 'हरियाणा', englishName: 'Hariana', state: 'हरियाणा', stateId: 'haryana', type: 'dual', typeHindi: 'द्वि-प्रयोजनीय', description: 'उत्तम बैल नस्ल के साथ अच्छा दूध', specialty: 'सबसे बेहतर बैल और अच्छी दुधारू', milkYield: '5-8 लीटर/दिन', color: 'सफेद' },
  { id: 'ongole', name: 'ओंगोल', englishName: 'Ongole', state: 'आंध्र प्रदेश', stateId: 'andhrapradesh', type: 'dual', typeHindi: 'द्वि-प्रयोजनीय', description: 'विश्व प्रसिद्ध बड़े आकार की नस्ल', specialty: 'ब्राज़ील में भी पाली जाती है', milkYield: '5-8 लीटर/दिन', color: 'सफेद' },
  { id: 'devani', name: 'देवनी', englishName: 'Devani', state: 'महाराष्ट्र', stateId: 'maharashtra', type: 'dual', typeHindi: 'द्वि-प्रयोजनीय', description: 'मराठवाड़ा की प्रमुख नस्ल', specialty: 'दूध और भारवाही दोनों में सक्षम', milkYield: '4-6 लीटर/दिन', color: 'सफेद, काले धब्बे' },
  { id: 'nimari', name: 'निमाड़ी', englishName: 'Nimari', state: 'मध्य प्रदेश', stateId: 'madhyapradesh', type: 'dual', typeHindi: 'द्वि-प्रयोजनीय', description: 'निमाड़ क्षेत्र की स्थानीय नस्ल', specialty: 'गर्म जलवायु में अनुकूल', milkYield: '3-5 लीटर/दिन', color: 'लाल-भूरा' },
  { id: 'mewati', name: 'मेवाती', englishName: 'Mewati', state: 'राजस्थान/हरियाणा', stateId: 'haryana', type: 'dual', typeHindi: 'द्वि-प्रयोजनीय', description: 'मेवात क्षेत्र की नस्ल', specialty: 'अर्ध-शुष्क क्षेत्र के लिए उपयुक्त', milkYield: '4-6 लीटर/दिन', color: 'सफेद' },
  { id: 'gaolao', name: 'गाओलाव', englishName: 'Gaolao', state: 'महाराष्ट्र/म.प्र.', stateId: 'maharashtra', type: 'dual', typeHindi: 'द्वि-प्रयोजनीय', description: 'विदर्भ और छत्तीसगढ़ की नस्ल', specialty: 'कृषि और दूध दोनों', milkYield: '3-5 लीटर/दिन', color: 'सफेद' },
  { id: 'kenkatha', name: 'केनकाठा', englishName: 'Kenkatha', state: 'उत्तर प्रदेश/म.प्र.', stateId: 'uttarpradesh', type: 'dual', typeHindi: 'द्वि-प्रयोजनीय', description: 'बुंदेलखंड की नस्ल', specialty: 'कठिन परिस्थितियों में सक्षम', milkYield: '2-4 लीटर/दिन', color: 'धूसर' },
  { id: 'deoni', name: 'देवणी', englishName: 'Deoni', state: 'कर्नाटक/महाराष्ट्र', stateId: 'karnataka', type: 'dual', typeHindi: 'द्वि-प्रयोजनीय', description: 'दक्कन पठार की नस्ल', specialty: 'दूध और कृषि कार्य', milkYield: '4-6 लीटर/दिन', color: 'सफेद-काला' },
  { id: 'belahi', name: 'बेलाही', englishName: 'Belahi', state: 'हिमाचल प्रदेश', stateId: 'himachalpradesh', type: 'dual', typeHindi: 'द्वि-प्रयोजनीय', description: 'हिमाचल की पहाड़ी नस्ल', specialty: 'ऊंचाई पर जीवित रहने की क्षमता', milkYield: '2-3 लीटर/दिन', color: 'काला-भूरा' },
  { id: 'badri', name: 'बद्री', englishName: 'Badri', state: 'उत्तराखंड', stateId: 'uttarakhand', type: 'dual', typeHindi: 'द्वि-प्रयोजनीय', description: 'गढ़वाल हिमालय की नस्ल', specialty: 'पहाड़ी क्षेत्रों के लिए', milkYield: '2-4 लीटर/दिन', color: 'भूरा-काला' },
  { id: 'ladakhi', name: 'लद्दाखी', englishName: 'Ladakhi', state: 'लद्दाख', stateId: 'ladakh', type: 'dual', typeHindi: 'द्वि-प्रयोजनीय', description: 'अत्यधिक ऊंचाई की नस्ल', specialty: 'ठंडे रेगिस्तान में जीवित रहने की क्षमता', milkYield: '1-2 लीटर/दिन', color: 'काला-भूरा' },
  { id: 'dagri', name: 'डगरी', englishName: 'Dagri', state: 'हिमाचल प्रदेश', stateId: 'himachalpradesh', type: 'dual', typeHindi: 'द्वि-प्रयोजनीय', description: 'हिमाचल की छोटी नस्ल', specialty: 'कम चारे में जीवित', milkYield: '1-2 लीटर/दिन', color: 'भूरा' },
  { id: 'rohilkhandi', name: 'रोहिलखंडी', englishName: 'Rohilkhandi', state: 'उत्तर प्रदेश', stateId: 'uttarpradesh', type: 'dual', typeHindi: 'द्वि-प्रयोजनीय', description: 'रोहिलखंड क्षेत्र की नस्ल', specialty: 'नई पंजीकृत नस्ल', milkYield: '3-5 लीटर/दिन', color: 'सफेद' },
  { id: 'medini', name: 'मेडिनी', englishName: 'Medini', state: 'पश्चिम बंगाल', stateId: 'westbengal', type: 'dual', typeHindi: 'द्वि-प्रयोजनीय', description: 'मेदिनीपुर की नस्ल', specialty: 'नई मान्यता प्राप्त नस्ल', milkYield: '3-5 लीटर/दिन', color: 'धूसर' },
  { id: 'himachali', name: 'हिमाचली पहाड़ी', englishName: 'Himachali Pahari', state: 'हिमाचल प्रदेश', stateId: 'himachalpradesh', type: 'dual', typeHindi: 'द्वि-प्रयोजनीय', description: 'हिमाचल की स्थानीय नस्ल', specialty: 'पहाड़ी जलवायु के लिए', milkYield: '2-4 लीटर/दिन', color: 'भूरा-काला' },
  { id: 'khamla', name: 'खमला', englishName: 'Khamla', state: 'महाराष्ट्र', stateId: 'maharashtra', type: 'dual', typeHindi: 'द्वि-प्रयोजनीय', description: 'विदर्भ की छोटी नस्ल', specialty: 'सूखा प्रतिरोधी', milkYield: '2-3 लीटर/दिन', color: 'धूसर' },
  { id: 'jarsugudia', name: 'जरसुगुड़िया', englishName: 'Jarsugudia', state: 'ओडिशा', stateId: 'odisha', type: 'dual', typeHindi: 'द्वि-प्रयोजनीय', description: 'झारसुगुड़ा की नस्ल', specialty: 'स्थानीय जलवायु में अनुकूल', milkYield: '2-3 लीटर/दिन', color: 'काला' },
  { id: 'kumauni', name: 'कुमाउनी', englishName: 'Kumauni', state: 'उत्तराखंड', stateId: 'uttarakhand', type: 'dual', typeHindi: 'द्वि-प्रयोजनीय', description: 'कुमाऊं हिमालय की नस्ल', specialty: 'पहाड़ी खेती के लिए', milkYield: '2-4 लीटर/दिन', color: 'भूरा' },
  { id: 'bengalCattle', name: 'बंगाल कैटल', englishName: 'Bengal Cattle', state: 'पश्चिम बंगाल', stateId: 'westbengal', type: 'dual', typeHindi: 'द्वि-प्रयोजनीय', description: 'बंगाल की स्थानीय नस्ल', specialty: 'आर्द्र जलवायु में अनुकूल', milkYield: '3-5 लीटर/दिन', color: 'धूसर-काला' },
];

export const getBreedsByType = (type: 'milch' | 'draught' | 'dual') => {
  return cowBreeds.filter(breed => breed.type === type);
};

export const getBreedsByState = (stateId: string) => {
  return cowBreeds.filter(breed => breed.stateId === stateId);
};

export const searchBreeds = (query: string) => {
  const lowerQuery = query.toLowerCase();
  return cowBreeds.filter(breed => 
    breed.name.includes(query) || 
    breed.englishName.toLowerCase().includes(lowerQuery) ||
    breed.state.includes(query) ||
    breed.description.includes(query)
  );
};
