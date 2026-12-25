var nav = new Vue({
	el: '#introNav',
	data: {
		navBar:[
			{
				id:'overview',
				title:'Home'
			},{
				id:'education',
				title:'About me'
			},{
				id:'paper',
				title:'Publications '
			},{
				id:'decision',
				title:'Decision Aids'
			},{
				id:'people',
				title:'People'
			},{
				id:'consulting',
				title:'Consulting'
			},{
				id:'miscellaneous',
				title:'Miscellaneous'
			}
		]
	}
})

var overview = new Vue({
	el:'#overviewC',
	data:{
		id:'overviewC',
		title:'Home',
		photo:'./img/xxm3.jpg',
		name:'Ximing XU',
		name2:'(徐铣明)',
		age:'38',
		nation:'汉',
		positions:[
			{
				pos:"Big Data Center for Children's Medical Care"
			},{
				pos:"Children's Hospital of Chongqing Medical University"
			}
		],
		email:'ximing@hospital.cqmu.edu.cn',
		tele:'18526547007',
		github:'https://github.com/ai4kids',
		github_src:'./img/github-fill.png',
		scholar:'https://scholar.google.ca/citations?user=gi-oCoMAAAAJ&hl=en',
		scholar_src:'./img/googlescholar.png',
		page:'https://loop.frontiersin.org/people/815764/overview',
		researchgate:'https://www.researchgate.net/profile/Ximing-Xu-2',
		researchgate_src:'./img/researchgate.png'
	}
})

var education = new Vue({
	el:'#educationC',
	data:{
		id:'educationC',
		title:'About Me',
		education:[
		]
	}
})

var consulting = new Vue({
	el:'#consultingC',
	data:{
		id:'consultingC',
		title:'Consulting',
		content:[
		]
	}
})

var program = new Vue({
	el:'#decisionC',
	data:{
		id:'decisionC',
		title:'Decision Aids',
		program:[
			{
				description:'A two-stage decision model for early Identification of autism Spectrum disorder by combining behavioral and developmental scales',
				website:'https://pediatricstats.com/tsdm'
			},{
				description:'Modified PIRO: A Prognostic Scale for Children with CAP',
				website:'https://mpiro.life/'
			}
		]
	}
})

var miscellaneous = new Vue({
	el:'#miscellaneousC',
	data:{
		id:'miscellaneousC',
		title:'Miscellaneous',
		papers:[
			{
				info1:'Translated the wonderful story',
				info2:'Statistics and the Ontario Lottery Retailer Scandal',
				website1:'http://probability.ca/lotteryscandal/',
				info3:'by Prof. Jeffrey Rosenthal into',
				info4:'Chinese',
				website2:'http://probability.ca/jeff/ftpdir/lotteryChinese.pdf'
			},{
				info1:'',
				info2:'MIMIC数据库简介&下载与安装教程',
				website1:'./MIMIC',
			},{
				info1:'',
				info2:'时间序列基础模型：预测未来的魔法？',
				website1:'./TSFM',
			},{
				info1:'',
				info2:'医学AI 素养智教助手网页版',
				website1:'./ai4mededu',
			},{
				info1:'',
				info2:'临床医生统计思维-20讲',
				website1:'./stats4clinmed',
			}
		]
	}
})

var people = new Vue({
	el:'#peopleC',
	data:{
		id:'peopleC',
		title:'People',
		current:[
			{
				person:'Mengwei Ding, MSc in Applied Statistics (2022-present)'
			},{
				person:'Yanqin Wang, MD in Pediatrics （2021-present, co-supervised with Prof. Qiu Li）'
			},{
				person:'Qiuhong Wei, MD in Pediatrics （2021-2024, co-supervised with Prof. Tingyu Li）'
			}
		],
		former:[
			{
				person:''
			}
		]
	}
})



var paper = new Vue({
	el:'#paperC',
	data:{
		id:'paperC',
		title:'Publications',
		direction:[
			{
				name:'1. 统计学理论',
				papers:[
					{
						info1:"Wei, Q., Xiao, L., Zhang, X., Wei, H., Wang, R., Ou, S., Zhang, C., Huo, H., Peng, Y., Liu, L., Song, P., Hua, Z., ",
						name: "Xu, X.",
						info2: " (2026). Real-World Use and Expert-Guided Optimization of a Large Language Model–Based Pediatric Health Assistant: Retrospective Observational Study. Journal of Medical Internet Research 28, e105346."
					},{
						info1:"Wei, Q., Zhang, D., Qu, L., ",
						name: "Xu, X.",
						info2: " (2026). Attitudes of physicians towards large language models in healthcare: insights from a stratified random survey in China. BMC Medical Informatics and Decision Making.",
						aname: "DOI: 10.1186/s12911-026-03941-z",
						site: "https://doi.org/10.1186/s12911-026-03941-z"
					},{
						info1:"Wang, K., Wei, Q., Wu, Y., Zhang, Q., Dai, Y., Wei, H., Liu, X., Wang, L., Zhang, L., Hao, Y., Yang, B., Jia, F., Yi, M., Li, F., Zhang, Y., Chen, L., Cheng, Q., Ding, Y., Yang, T., Chen, J., Song, P., Wang, C., ",
						name: "Xu, X.,",
						info2: "Li, T. (2026). Fine-tuned large language models for early identification of autism spectrum disorder: a multicenter study in China. Child and Adolescent Psychiatry and Mental Health.",
						aname: "DOI: 10.1186/s13034-026-01184-4",
						site: "https://doi.org/10.1186/s13034-026-01184-4"
					},{
						info1:"Cai, P., Huang, G., ",
						name: "Xu, X.",
						info2: " (2026). Benchmarking time series foundation models for multi-country infectious disease forecasting: a retrospective evaluation across over 70 diseases. BMC Public Health.",
						aname: "DOI: 10.1186/s12889-026-29918-1",
						site: "https://doi.org/10.1186/s12889-026-29918-1"
					},{
						info1:"Ding, Z., Zhang, Z., Dou, Y., Jia, Y., An, Y., Tang, X., Kanegane, H., ",
						name: "Xu, X.,",
						info2: "Zhao, X., Yang, X. (2026). Differential efficacy and safety of ruxolitinib in primary versus secondary hemophagocytic lymphohistiocytosis: a systematic review and meta-analysis. Annals of Hematology.",
						aname: "DOI: 10.1007/s00277-026-07274-9",
						site: "https://doi.org/10.1007/s00277-026-07274-9"
					},{
						info1:"Wang, K., Wei, Q., Yang, T., Jia, F., Hao, Y., Li, J., Chen, J., Li, T., Chen, H., ",
						name: "Xu, X.",
						info2: " (2026). Latent Profile Analysis of Sleep Patterns in Children With Autism Spectrum Disorder. Pediatric Discovery 4(1), e70030."
					},{
						info1:"Zhang, Y., Chen, J., Li, Y., Zhang, L., Chen, Y., Wang, J., ",
						name: "Xu, X.",
						info2: ", Luo, X., Wang, H. (2025). Trajectories of childhood atopic dermatitis and their association with attention-deficit hyperactivity disorder. Pediatric Allergy and Immunology 36(11), e70249."
					},{
						info1:"Wang, Y., Huang, G., Chen, C., Li, Q., ",
						name: "Xu, X.",
						info2: " (2025).A Comparative Study of Time Series Foundation Models for Hand, Foot and Mouth Disease Forecasting: TimesFM, Moirai, and Traditional Approaches. Frontiers in Public Health. 13, 1634138."
					},{
						info1:"Long, X., Li, W., Tang, Y., Luo, Z., Luo, J., Fu, Z., Liu, E., ",
						name: "Xu, X.",
						info2: ", Deng, Y. (2025).Online Tool for Predicting Severe Cases of Childhood Community-Acquired Pneumonia Based on the PIRO Concept. Pediatric Pulmonology. 60, e71199."
					},{
						info1:"Xu, X., Zhang, X., Whitehead, H., Kong, D., ",
						name: "Xu, X.",
						info2: "(2025).Composite likelihood inference for analysis of individual animal identification data. Ecological Informatics. 90, 103298."
					},{
						info1:"Zhang, H., Wei, X., Liu, W., Leng, H., Shen, Q., Wan, X., ",
						name: "Xu, X.",
						info2: ", Zheng, X. (2025).Latent class analysis identifies distinct pain phenotypes in newly diagnosed systemic juvenile idiopathic arthritis. Arthritis Research & Therapy. 27, 71."
					},{
						info1:"Wei, Q., Dong, W.,..., ",
						name: "Xu, X.",
						info2: " (2024).Performance Evaluation of Lightweight Open-source Large Language Models in Pediatric Consultations: A Comparative Analysis. arXiv preprint arXiv:2407.15862."
					},
					
					{
						info1:"Wei, Q., Cui, Y.,..., Jin, Z. , ",
						name: "Xu, X.",
						info2: ", Li, T. (2024).Early identification of autism spectrum disorder based on machine learning with eye-tracking data. Journal of Affective Disorders. 358, 326-334."
					},
					{
						info1:"Zhu, Z., Liu, L., Du, M., Ye, M., ",
						name: "Xu, X.",
						info2: ", Xu, Y. (2024). Pediatric Sedation Assessment and Management System (PSAMS) for Pediatric Sedation in China: Development and Implementation Report. JMIR Medical Informatics. 12(1), e53427."
					},
					{
						info1:"Wei, Q., Xiao, Y., Yang, T., ..., ",
						name: "Xu, X.",
						info2: ", Li, T. (2024). Predicting Autism Spectrum Disorder Using Maternal Risk Factors: A Multi-Center Machine Learning Study. Psychiatry Research, 334: 115789."
					},{
						info1:"Wei, Q., Yao, Z., Cui, Y., Wei, B., Jin, Z., ",
						name: "Xu, X.",
						info2: ". (2024). Evaluation of ChatGPT-generated medical responses: A systematic review and meta-analysis. Journal of Biomedical Informatics, 151:104620."
					},{
						info1:"Xu, L., Reid, N., ",
						name: "Xu, X.",
						info2: " (2023). A note on information bias and efficiency of composite likelihood. Statistica Sinica, 2023, 34: 523-526."
					},{
						info1:"Xu, L., Kong, D., Wang, L., Gu, H., Kenney, T., ",
						name: "Xu, X.",
						info2: " (2023). Proportional stochastic generalized Lotka-Volterra model with an application to learning microbial community structures. Applied Mathematics and Computation, 448: 127932."
					},{
						info1:"Wei, Q., Wang, Y., Yao, Z., Cui, Y., Wei, B., Li, T., ",
						name: "Xu, X.",
						info2: " (2023). Evaluation of ChatGPT’s performance in providing treatment recommendations for pediatric diseases. Pediatric Discovery, 1(3), e42."
					},{
						info1:"Hu, S., ",
						name: "Xu, X.",
						info2: ", Li, C., et al. (2023). Long-term exposure to ambient ozone at workplace is positively and non-linearly associated with incident hypertension and blood pressure: longitudinal evidence from the Beijing-Tianjin-Hebei medical examination cohort. BMC Public Health, 23: 2011.(PhD student Songhua Hu is the first author)"
					},{
						info1:'Wei, Q., Cui, Y., Wei, B., Cheng, Q., ',
						name: 'Xu, X.',
						info2: ' (2023). Evaluating the performance of ChatGPT in differential diagnosis of neurodevelopmental disorders: A pediatricians-machine comparison. Psychiatry Research, 327: 115351.'
					},
					// {
					// 	info1:'Xu, L., Reid, N., ',
					// 	name: 'Xu, X.',
					// 	info2: ' (2023+). A note on information bias and efficiency of composite likelihood. Statistica Sinica, the preprint is ',
					// 	site:'https://www3.stat.sinica.edu.tw/ss_newpaper/SS-2022-0167_na.pdf',
					// 	aname:'available online',
					// 	append: '(DOI: 10.5705/ss.202022.0167).'
					// }
					{
						info1:'Wei, Q., Xu, XL., ',
						name: 'Xu, X.',
						info2: ', Cheng, Q. (2023). Early identification of autism spectrum disorder by multi-instrument fusion: A clinically applicable machine learning approach. Psychiatry Research, 320: 115050.'
					},{
						info1:'Xiao, L., ',
						name: 'Xu, X.',
						info2: ', et al. (2023). Low total cholesterol predicts early death in children with hemophagocytic lymphohistiocytosis. Frontiers in Pediatrics, 10: 1006817.'
					},{
						info1:'Wei, Q., Cao, H., Shi, Y., ',
						name: 'Xu, X.',
						info2: ', Li, T. (2022). Machine learning based on eye-tracking data to identify Autism Spectrum Disorder: A systematic review and meta-analysis. Journal of Biomedical Informatics, 137: 104254.'
					},{
						info1:null,
						name: null,
						info2:'Luo, Y., Tan, L., et al. (2022). Characteristics of wild bird resistomes and dissemination of antibiotic resistance genes in interconnected bird-habitat systems revealed by similarity of bla',
						sub: 'TEM',
						info3: ' polymorphic sequences. Environmental Science & Technology, 56 (21), 15084-15095.'
					},{
						info1:'Li, J., An, X., ',
						name: 'Xu, X.',
						info2: ', et al. (2022). Type O blood, the MCHC, and the reticulocyte count impact the early recurrence of primary warm-antibody autoimmune hemolytic anemia in children: a retrospective cohort analysis. Frontiers in Pediatrics, 10: 881064.'
					},{
						info1:'Li, Y., ',
						name:'Xu, X.',
						info2:', Guo, Z., et al. (2022). Neonatal Streptococcus pneumoniae infection induces long-lasting dysbiosis of the gut microbiota in a mouse model. Frontiers in Microbiology, 13: 961684.'
					},{
						info1:'He, J.,  Hu, S., ',
						name:'Xu, X.',
						info2:', et al. (2022).  Association of long-term exposure to PM2. 5 in workplace with fasting plasma glucose among asymptomatic adults: A multicenter study in North China. Environment International, 166: 107353.  (PhD student Songhua Hu is the co-first author)'
					},{
						info1:'Aeberhard, W., Cantoni, E., Field, C., Künsch, H., Mills-Flemming, J., and ',
						name:'Xu, X.',
						info2:' (2021). Robust estimation for discrete-time state space models. Scandinavian Journal of Statistics, 48, 1127-1147. (Authors are alphabetically ordered)'
					},{
						info1:'Ma, J., Xu, XL., Li, M., Zhang, Y.…, ',
						name:'Xu, X.',
						info2:', Wang, Y. (2021). Predictive models of aging of the human eye based on ocular anterior segment morphology. Journal of Biomedical Informatics, 120: 103855. (PhD student Xueli Xu is the co-first author)'
					},{
						info1:'Zeng, Q.,  Yang, Z., Wang, F., Li, D., .…, ',
						name:'Xu, X.',
						info2:', Dai, W. (2021). Association between metabolic status and gut microbiome in obese populations. Microbial Genomics, 7：000639.'
					},{
						info1:'',
						name:'Xu, X.',
						info2:' and Xu, L. (2020). Existence and asymptotic behaviour of positive solutions to a stochastic multispecies Holling type II model. Stat, 9: e266.'
					},{
						info1:'Xu, XL., Xie, Z., Yang, Z., Li, D. and ',
						name:'Xu, X.',
						info2:' (2020). A t-SNE based classification approach to compositional microbiome data. Frontiers in Genetics, 11:620143. (PhD student Xueli Xu is the first author)'
					},{
						info1:'Li, H., et al. (2020). The prolonged disruption of a single-course amoxicillin on mice gut microbiota and resistome, and recovery by inulin. Environmental Pollution, 265: 114651.',
						name: null,
						info2: null
					},{
						info1:'Yang, J., Li, D., Yang, Z. …, ',
						name:'Xu, X.',
						info2:', et al. (2020). Establishing high-accuracy biomarkers for colorectal cancer by comparing fecal microbiomes in patients with healthy families. Gut Microbes, 11, 918-929. (PhD student Zhenyu Yang is the co-first author).'
					},{
						info1:'Dong, G., Zhang, J., Yang, Z. …, ',
						name:'Xu, X.',
						info2:', et al. (2020). The association of gut microbiota with idiopathic central precocious puberty in girls. Frontiers in Endocrinology, 10: 941.(PhD student Zhenyu Yang is the co-first author).'
					},{
						info1:'Zhou, P., et al. (2020). Perinatal antibiotic exposure affects the transmission between maternal and neonatal microbiota and is associated with early-onset sepsis. Msphere, 5: e00984-19.',
						name: null,
						info2: null
					},{
						info1:'Huang, C. …, ',
						name:'Xu, X.',
						info2:', et. al. (2019). Distinct gut microbiota composition and functional category in children with cerebral palsy and epilepsy. Frontiers in Pediatrics, 7: 394.'
					},{
						info1:'Dai, W., et al. (2019). An integrated respiratory microbial gene catalogue to better understand the microbial aetiology of Mycoplasma pneumoniae pneumonia. GigaScience, 8: giz093.',
						name: null,
						info2: null
					},{
						info1:'Li, D., et al. (2019). Intestinal Bacteroides sp. imbalance associated with the occurrence of childhood undernutrition in China. Frontiers in Microbiology, 10:2635.',
						name: null,
						info2: null
					},{
						info1:'Zeng, Q., et al. (2019). Discrepant gut microbiota markers for the classification of obesity-related metabolic abnormalities. Scientific Reports, 9: 13424.',
						name: null,
						info2: null
					},{
						info1:'',
						name:'Xu, X.',
						info2:', Cantoni, E., Mills-Flemming, J. and Field, C. (2015).  Robust state space models for estimating fish stock maturities. Canadian Journal of Statistics, 43, 133-150.'
					},{
						info1:'',
						name:'Xu, X.',
						info2:', Dunn, K. and Field, C. (2015). A robust ANOVA approach to estimating a phylogeny from multiple genes. Molecular Biology and Evolution, 32, 2186-2194.'
					},{
						info1:'',
						name:'Xu, X.',
						info2:' and Reid, N. (2011). On the robustness of maximum composite likelihood estimate. Journal of Statistical Planning and Inference, 141, 3047-3954.'
					},{
						info1:'Costa, V., Dantas, S., Sankoff, D. and ',
						name:'Xu, X.',
						info2:' (2012). Gene clusters as intersections of powers of paths. Journal of the Brazilian Computer Society, 18, 129-136.'
					},{
						info1:'',
						name:'Xu, X.',
						info2:' and Sankoff, D. (2008). Tests for gene clusters satisfying the generalized adjacency criterion. Lecture Notes in Computer Science, 5167, 152-160. (This paper was chosen as the first best full paper of the 3rd Brazilian Symposium on Bioinformatics)'
					},{
						info1:'王言覃 , 张拔群 , 李秋 , ',
						name:'徐铣明',
						info2:' (2023). 真实世界研究在儿科人群中的应用现状与挑战. 中华儿科杂志, 61(04): 377-380.'
					},{
						info1:'高洁, 徐雪丽, ',
						name:'徐铣明',
						info2:', 韦秋宏, 张站站, 程茜 (2021). 真实世界不同出生体重早产儿体格生长规律的研究. 中华儿科杂志, 59(8):665-671.'
					},{
						info1:'魏凤英, 王金杰, ',
						name:'徐铣明',
						info2:', 高建召, 王博灵, 马驰宇, 彭志行, 靳祯, 黄森忠 (2020). 全球新型冠状病毒肺炎疫情发展趋势预测. 疾病监测, 6: 467-472.'
					},{
						info1:'黄森忠,  魏凤英 , 彭志行,  靳祯,  王金杰,  ',
						name:'徐铣明',
						info2:',  张新岩,  徐建国 (2020). 常态化防控下新型冠状病毒肺炎新发疫情研判方法. 疾病监测, 8: 679-686.'
					},{
						info1:'万燕南, 隋雅楠, ',
						name:'徐铣明',
						info2:', 张站站, 钟元峰, 程茜 (2019). 出生体重不一致双胎0～4岁体格生长状况研究. 中国实用儿科杂志, 34: 689-693.'
					}
				]
			}
		]
	}
})

var isShowList = false

$(document).ready(function(){
	$(".navBt").click(function(){
		if(isShowList){
			$(".navList").css('display','none')
			isShowList = false
		}else{
			$(".navList").css('display','block')
			isShowList = true
		}
	})
	$(".navLi").click(function(){
		var id = "#"+$(this).attr('id')+"C"
		var top = $(id).offset().top
		$("html,body").animate({scrollTop:top}, 200);
		$(".content").animate({scrollTop:top}, 200);
	})
})
