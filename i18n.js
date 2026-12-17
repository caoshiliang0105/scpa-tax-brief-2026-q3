(()=>{
function enrich(data,en){
 const pick=(zh,eng)=>en?eng:zh;
 const split=s=>s.split('|');
 const rows=s=>s.split('~').map(split);
 const fg='https://fgk.chinatax.gov.cn/zcfgk/';
 const extra=(id,date,start,ref,url,z,e)=>{
 const [title,summary,key,action,...body]=split(pick(z,e));
 const pair=i=>body.slice(i,i+2);
 data.push([id,'admin',pick('税收征管','Tax administration'),'evidence filing',date+' · '+pick('发布','Issued'),title,summary,key,action,pick(...split(ref)),start,summary,action,[pair(0),pair(2),pair(4)],[body.slice(6,9),body.slice(9,12)],[pair(12),pair(14),pair(16)],'','',[[pick('政策原文','Official text'),fg+url+'/content.html',pick('官方文件','Official source')]]]);
 };
 if(q4){
 extra('review','11.24','2027-01-01','国家税务总局令第63号|STA Order No. 63','c100011/c5253911',
 '税务行政复议修订，处理与处罚决定分别申请|一次稽查可能产生多份决定。即使指向同一违法行为，申请人对两项行政行为都有异议时，也要分别提出申请。|一事一申请|逐份登记送达日期、救济途径和前置条件，分别准备请求与证据。|识别文书|核对作出行为的机关、文号及具体争议。|申请渠道|可通过互联网渠道提出复议申请，保存提交记录。|受理跟踪|审查期内未作出不予受理决定的视为受理，可以主动查询进度。|申请渠道|原规则下可书面或口头申请。|修订规则明确互联网申请渠道。|审理|原规则未单设本次修订的简易程序。|区分普通和简易程序，事实清楚、权利义务明确、争议不大的案件可按规定适用简易程序。|期限|不要将未收到受理通知书视作尚未受理。|资料|共用证据可建立索引，分别说明与两份决定的关联。|资金|纳税争议须单独核验缴税、滞纳金或担保等复议前置要求。',
 'Separate applications for tax assessments and penalties|One inspection may result in two decisions. A taxpayer challenging both must file separately even if the conduct is identical.|One application per act|Record service dates, remedies and prerequisites for each decision.|Decisions|Identify the issuing authority, reference and disputed act.|Channels|Online applications are expressly permitted. Save proof of submission.|Acceptance|If no refusal is issued within the review period, the application is deemed accepted. Check progress directly.|Filing|Written and oral applications were available.|The revised rules expressly provide for online filing.|Procedure|The previous rules did not set out this separate simplified procedure.|A simplified procedure may apply to clear facts, well-defined rights and limited disputes.|Timing|Acceptance may occur without written notice.|Evidence|Index shared evidence and explain its relevance to each decision.|Funding|Check tax payment, late fees and security requirements separately for disputes over tax due.');
 extra('inspection','11.13','2027-01-01','国家税务总局公告2026年第23号|STA Bulletin 23 (2026)','c100012/c5253943',
 '风险管理新增专用税务检查证|新增证件适用于税务人员开展风险管理相关工作。接到核查要求时，应同步核对人员身份、任务范围和资料清单。|更新现场接待流程|证件种类说明工作用途，不能据此认定企业存在偷税行为。|用途|适用于风险管理相关工作。|归口|由税收大数据和风险管理部门归口管理。|制式|竖式藏青色皮质证夹，用于与其他专用证区分。|分类|已有稽查、征收管理部门专用证。|增加风险管理专用证。|管理依据|2018年第44号公告发布检查证管理办法。|其他具体事项继续按该办法执行。|前台|记录到访机关、姓名和证件信息，通知税务负责人。|财务|明确资料期间、主体和提交渠道，留存交接清单。|复核|遇身份疑问，通过主管机关公开渠道核实，勿仅凭证夹颜色判断。',
 'New credentials for tax risk management officers|The new inspection credential covers risk management work. Check identity, scope and the records requested.|Update reception procedures|The credential identifies a function and does not establish tax evasion.|Purpose|Tax risk management activities.|Administration|Managed by tax data and risk management departments.|Appearance|A vertical navy leather wallet distinguishes the credential.|Categories|Dedicated credentials existed for inspection and collection departments.|A risk management credential is added.|Governance|STA Bulletin 44 (2018) governs inspection credentials.|The existing measures continue to govern other matters.|Reception|Record the authority and officer details and notify the tax lead.|Finance|Confirm periods, entities and delivery channels. Keep a handover list.|Verification|Verify doubts through official channels. Colour alone is insufficient.');
 const trust=clone((en?EN:ZH).find(p=>p[0]==='trust'));
 trust[4]=pick('12.31 · 年末复核','Dec 31 · Review');trust[5]=pick('离岸信托年末复核：担保、借款与代付费用','Offshore trusts at year-end: guarantees, loans and expenses');
 trust[6]=trust[11]=pick('非居民个人装入财产的离岸信托，即使没有现金分配，也可能因向关联居民个人提供经济利益而触发个税申报。','A trust funded by a non-resident may trigger reporting for a related resident even without a cash distribution.');
 trust[7]=pick('区分两类视同分配','Deemed distributions');trust[8]=trust[12]=pick('逐笔核对债务支持是否解除、借款是否归还，另查代付费用和低价使用财产。','Check releases and repayments separately from expenses and below-market use.');
 trust[13]=rows(pick('先查控制|非居民装入但由居民实际控制的，按居民装入规则另行判断。~再查受益人|追踪关联居民个人及其关联方、控制或实际受益的组织。~最后查时间|对照第十二条核验年末未解除的担保和未归还借款。','Control|Apply the resident funding rules where a resident exercises actual control.~Benefits|Trace related residents, connected parties and entities they control or benefit from.~Timing|Check outstanding security and loans under Article 12.'));
 trust[10]=pick("2026年12月31日为担保及借款的年末判断时点","Review outstanding guarantees and loans at 31 December 2026");trust[14]=rows(pick("担保与借款|只核对现金分配会遗漏债务支持。|核实担保是否在当年12月31日前解除、借款是否归还。未解除或未归还的，按第十二条判断视同分配。~代付费用|账面列作费用报销，个人未直接收到分配款。|核查实际受益人及代付金额。代付费用不适用上述借款归还测试。~财产使用|未收取租金或仅象征性收费。|核对实际使用记录和可比市场价格，识别无偿或明显低价使用形成的利益。","Debt support|Cash distributions alone do not capture guarantees or loans.|Check for release or repayment by 31 December. Apply Article 12 to outstanding amounts.~Expenses|The trust books a reimbursement without making a cash distribution.|Identify the beneficiary and amount. The loan repayment test does not apply.~Use of assets|The trust charges no rent or only a nominal fee.|Compare actual terms with market rates to identify free or substantially discounted use."));
 trust[15]=rows(pick('担保|索取解除文件及生效日期。~借款|核对还款流水与本金余额。~费用|将代付报销单独列示，不能套用借款的年末测试。~申报|留存信托文件、受益人关系及利益计算底稿。','Security|Obtain dated releases.~Loans|Reconcile repayments and outstanding balances.~Expenses|Do not apply the loan deadline to reimbursements.~Reporting|Retain trust deeds, relationship records and calculations.'));
 data.push(trust);
 }
 const by=id=>data.find(p=>p[0]===id);
 const link=(id,z,e,url)=>by(id)[18].push([pick(z,e),url,pick('官方解读','Official guidance')]);
 if(q4){
 link('review','总局解读及申请示例','STA guidance and example',fg+'c100015/c5253909/content.html');
 link('returns','总局换表衔接三例','STA transition examples',fg+'c100015/c5254023/content.html');
 by('returns')[8]=by('returns')[12]=pick('非试点纳税人申报2026年12月所属期仍用旧表。试点企业按所属期及试点范围判断。','Non-pilot filers use the old return for December 2026. Pilot participants must check coverage for the period concerned.');
 }
 link('trust','官方政策问答','Official Q&A',fg+'c100015/c5251294/content.html');
 const cases={
 returns:['更正、注销和逾期申报如何选表','Corrections, deregistration and late returns','A企业2026年11月进入试点，2027年6月更正试点前的2026年9月申报，仍用旧表。未参加试点的B企业2027年1月25日注销，提前申报当年1月使用新表。未参加试点的C企业2027年2月补报2026年各月使用旧表，申报2027年1月则使用新表。','A joined the pilot in November 2026. Its June 2027 correction for September 2026 uses the old form. Non-participant B deregisters on 25 January 2027 and files January early on the new form. In February 2027, non-participant C uses old forms for overdue 2026 returns and the new form for January 2027.'],
 review:['同一稽查事项收到两份决定','Two decisions from one inspection','总局举例，稽查局针对同一违法行为分别出具税务处理决定和税务行政处罚决定。申请人对两份决定均不服，应分别申请复议。两项申请可涉及相同事实，但各自针对一项行政行为。','The STA describes an assessment and a penalty arising from the same conduct. A taxpayer disputing both must submit two applications, each identifying the relevant decision.'],
 trust:['毕马威实务情景｜债务支持与费用报销','KPMG scenarios | Debt support and expense payments','情景一，非居民个人装入的信托为关联居民个人债务提供担保或借款，若当年12月31日前仍未解除或归还，按视同分配处理。情景二，信托替该居民个人报销费用，或让其无偿、明显低价使用财产，也可能构成视同分配。费用与财产使用须单独判断，不能把年末解除条件套用于全部利益。','A trust funded by a non-resident guarantees a related resident’s debt or makes a loan. Article 12 treats unreleased security or an unpaid loan at the statutory year-end deadline as a distribution. Separately, reimbursements or free or markedly discounted use of assets may trigger the rule without the loan timing test.']
 };
 for(const p of data){
 const c=cases[p[0]];
 if(c){p[16]=c[+en];p[17]=c[2+Number(en)]}
 if(p[0]==='trust'&&en)p[18].forEach(x=>{if(x[1].includes('kpmg.com'))x[1]=x[1].replace('/zh/','/en/')});
 }

 const changes={
 withholding:['起征点|2026年1月起，按次纳税起征点已为每次（日）销售额1,000元。|11月沿用该标准。七类服务按同一自然人、同一付款单位归集，达到标准再核完税及优惠情况。','Threshold|The RMB 1,000 threshold per transaction or day already applied from January 2026.|November retains it. Aggregate covered sales by individual and payer and check prior payment and relief.'],
 retail:['征收环节|普通应税乘用车主要在生产或进口环节征收，超豪华车另有零售加征。|新规将应税小汽车移至零售环节，存量车按制造或进口日期衔接。','Tax point|Ordinary taxable passenger cars were taxed upstream. Ultra-luxury cars also attracted retail tax.|Retail taxation applies under the new rules, subject to inventory cut-offs.'],
 returns:['适用范围|2026年试点范围及起始期由各地确定，非试点所属期沿用旧表。|2027年1月所属期起按全国新规，首次换表核对期末数和期初数。','Coverage|Local pilots determined coverage in 2026. Other periods used prior forms.|National rules apply from January 2027. Reconcile opening and closing balances.'],
 rail:['发票样式|原有铁路电子客票可供报销。|新增可选样式，差旅系统应同时识别两种票面，按发票号码核查重复入账。','Format|The existing rail e-invoice supported expense claims.|An optional format is added. Accept both and check invoice numbers for duplicates.'],
 penalties:['不予处罚|2021年两批清单列明14项首违不罚事项。|14项纳入轻微阶次，另列8项轻微不罚事项。两类清单适用条件不同。','Relief|Two 2021 lists covered 14 first offences.|All 14 remain covered. A separate eight-item list has different correction and harm tests.'],
 dividend:['分红现金流|原暂免政策下，符合条件的外籍个人取得外商投资企业股息红利可暂免个税。|不考虑其他减免时，每100万元税前股息扣税20万元，实付80万元。','Cash proceeds|Qualifying dividends from foreign-invested enterprises previously enjoyed temporary exemption.|Without other relief, RMB 1 million gross yields RMB 800,000 after RMB 200,000 withholding.'],
 restricted:['成本缺失的影响|先核初始登记申请时间，历史存量股份不能直接套用新登记规则。|适用新规且未按规定申报原值，按转让收入全额预扣20%，最终清算再核实际成本。','Cost basis|Check initial registration dates before applying the rules to legacy shares.|For covered shares with missing cost reports, withhold 20% of gross proceeds pending reconciliation.'],
 vatboundary:['违约赔偿|先核实违约金与已发生应税交易是否有关。|未发生应税交易的违约赔偿不因该笔收入本身触发进项转出，仍需追溯购进用途。','Damages|Establish whether a taxable supply occurred.|Damages without a supply do not alone trigger reversal. Check the use of purchases.'],
 battery:['报价与扣税|原免税品种无该环节消费税成本。|恢复征税品种分别按2%、4%分阶段测算，符合条件的已税原料另核扣税。','Pricing|Previously exempt products carried no consumption tax at this stage.|Model the 2% and 4% phases separately and verify credits for taxed materials.'],
 trust:['利益归属|仅查现金分配记录容易遗漏由他人代付的利益。|第十二条列明担保、借款、费用代付及间接利益等视同分配情形，需穿透核对实际受益人。','Benefits|Cash records alone may miss indirect benefits.|Article 12 covers security, loans, paid expenses and indirect benefits. Identify the actual recipient.'],
 reorg:['持股比例|过去实务中常按全体一致判断交易能否适用特殊处理。|合计持股超过50%并达成一致等条件满足时，按对应份额区分处理。恰好50%未超过门槛。','Ownership|Practice often assumed unanimous agreement.|Qualifying treatment can be apportioned. Exactly 50% does not meet the more-than-50% test.'],
 exchange:['所得确认|一般规则下，交换所得在交易年度一次确认。|符合条件可最长分五年均匀确认。提前转让换入资产时，剩余所得须提前确认。','Recognition|Gains generally arise in full in the exchange year.|Spread qualifying gains evenly over up to five years. Early sale accelerates the balance.'],
 voc:['排放记录|原环境管理台账侧重排放量和许可管理。|试点企业还须按排放源计算污染当量，每0.95千克折算一个当量，再适用当地税额。','Records|Permits and emissions were tracked for regulatory purposes.|Pilot taxpayers convert each 0.95 kg into one pollution equivalent and apply local rates.'],
 advanced:['年度资格|2025年度入选资格有适用期限。|2026年仍须按批次申请，不能仅凭上年名单继续抵减。核对销售占比和剔除项目。','Annual eligibility|The 2025 listing was time-limited.|Reapply for 2026 and verify the manufacturing sales ratio and exclusions.'],
 land:['过渡期|先判断地块是否依被废止文件享受减免。|符合过渡条件的地块自2026年9月减半一年，2027年9月恢复全额；新规明确免税的用途另判。','Transition|Identify relief under superseded instruments.|Qualifying plots receive half relief for one year from September 2026. Review continuing exemptions separately.']
 };
 for(const p of data){
 const id=p[0],change=changes[id];
 if(!change)continue;
 if(id==='withholding'){p[14].splice(1,1);p[18].push([pick('起征点适用期间','VAT threshold dates'),'https://shanxi.chinatax.gov.cn/son/detail/ty-11401-545-1817690',pick('官方文件','Official text')])}
 if(id==='rail')p[14]=[];
 if(id==='exchange')p[14].shift();
 p[14].unshift(split(change[+en]));
 }
}
const quarterFour = [
['retail','consumption','industry filing burden evidence','12.14','2027-01-01','财政部 海关总署 税务总局公告2026年第31号 / 税务总局公告第25号','MOF, GACC and STA Bulletin 31 / STA Bulletin 25 (2026)',[20,19],
'车、艇和珠宝消费税改在零售环节征收|经销商需区分首次登记、经营主体间流转和自用。烟花爆竹新增批发征税环节，木制一次性筷子税目取消。|跨年库存分批处理|先查制造或进口日期，再确定零售端是否缴税。|车辆与游艇|向依法需要办理首次登记的买方销售属于零售。符合规定的经营主体自用，在移送使用时申报。|珠宝|向贵重首饰及珠宝玉石经营主体以外的买方销售属于零售，税率为5%。|开票申报|新车向消费者销售开具机动车销售统一发票。游艇零售发票一票一艇，申报另附销售明细。|国产普通乘用车|2027年前制造的非超豪华车辆，原生产方按旧规缴税，零售方销售不缴。|新制应税乘用车按排量分档，1.5升以上至2.0升含本数适用5%。超豪华车另有加征规定。|其他贵重首饰和珠宝玉石|实施前在生产或进口环节已完税的存货，至2027年2月28日零售或自用不再缴税。|3月1日起按新规申报，旧库存过渡待遇结束。|毛利测算|按车型和成交价格重算零售税款，单列超豪华车。|盘点凭证|国产车按整车出厂合格证记载日期分组。进口车另核报关、提前申报及进境日期。|申报准备|核对新版消费税及附加税费申报表，按所属期切换。|库存交接|将已完税珠宝库存与采购批次、销售和自用记录逐笔匹配。',
'Consumption tax shifts to retail sales of vehicles, yachts and jewellery|Retailers must identify first registrations, sales to dealers and goods taken for own use. Fireworks are also taxed at wholesale. Disposable wooden chopsticks are removed from scope.|Separate opening inventory|Check manufacture or import dates before charging tax.|Vehicles and yachts|A sale to a buyer required to register the vehicle or yacht for the first time is a retail sale. Report qualifying own use on transfer.|Jewellery|Sales to buyers outside the jewellery trade are retail sales subject to 5% tax.|Invoices and returns|Issue a unified motor vehicle sales invoice for new vehicles sold to consumers. Report one yacht per retail invoice and attach the sales schedule to the return.|Domestic passenger cars|For non-luxury cars made before 2027, the producer applies the previous rules and the retailer pays no tax on sale.|For newly manufactured taxable cars, engines over 1.5 litres and up to 2 litres attract 5%. A separate surcharge applies to ultra-luxury cars.|Other precious jewellery and gemstones|Stock taxed at production or import before 2027 incurs no further tax on retail sale or own use through 28 February 2027.|The transitional relief ends on 1 March 2027.|Margins|Recalculate tax by model and selling price. Review ultra-luxury cars separately.|Evidence|Use factory certificates for domestic cars. For imports check customs declarations, advance filings and entry dates.|Returns|Switch to the new consumption tax return by tax period.|Inventory|Match tax-paid jewellery to purchase lots, sales and own use.'],
['returns','vat','filing evidence burden','12.01','2027-01-01','国家税务总局公告2026年第24号','STA Bulletin 24 (2026)',[23],
'增值税申报换表，首次申报须结转上期余额|境内增值税纳税人原则上适用新表，自然人及另有规定的情形除外。业务信息决定预填内容，纳税人确认后完成申报。|以税款所属期为准|2027年1月申报2026年12月税款，仍按原所属期处理。|业务信息|先核对业务信息表，再复核系统定制的主表和附列资料。|销售与进项|分别核对未开票销售、扣除项目、简易计税和加计抵减明细。|出口业务|适用增值税征税政策的出口货物，申报时在电子税务局确认数据用途。|期末余额|保留原表末期申报数据及更正记录。|首次填新表时将上期期末余额转入对应栏次，避免遗漏或重复。|附加税费|按原所属期适用表单申报。|附列资料（三）仍区分一般纳税人与小规模纳税人。|进料加工|复出口用途确认需填对应耗用的保税进口料件金额。|预缴|符合实施条例第四十五条第一款并按规定预缴的，除另有规定外填预缴表及附列资料。|现金流|余额漏转可能影响应补税额，确认前逐栏勾稽。|复核|导出预填数据，与总账和开票明细核对后再提交。',
'New VAT return requires opening balances to be carried forward|The return generally applies to domestic VAT taxpayers other than individuals, subject to specific exceptions. Taxpayers must confirm the prefilled data.|Use the tax period|December 2026 liabilities filed in January still fall under the prior rules.|Business profile|Check the business information form and the resulting schedules.|Sales and purchases|Review uninvoiced sales, deductions, simplified taxation and additional VAT offsets separately.|Exports|Confirm the use of export data in the electronic tax portal for goods subject to VAT on export.|Balances|Retain the final return and any amendments.|Carry closing balances to the corresponding fields on first filing.|Surcharges|Use the forms applicable to the earlier period.|Schedule III has separate versions for general and small-scale taxpayers.|Processing trade|Report bonded imported materials consumed in goods re-exported under processing with purchased materials.|Prepayments|Unless otherwise provided, prepayments under Article 45(1) of the implementing regulations require a prepayment form and schedules.|Cash flow|Omitted balances can affect tax payable.|Review|Reconcile prefilled amounts to the ledger and invoices before submission.'],
['rail','vat','evidence filing','11.04','2026-12-01','税务总局 国铁集团公告2026年第22号','STA and China Railway Bulletin 22 (2026)',[28],
'铁路电子客票新增样式，代购退改签须区分开票人|旅客、实际付款购票人和代办人的申领路径不同。第三方售票平台不得提供铁路电子客票开具、交付或下载服务。|退改签要当场取单|线下代办退改签时，凭旅客有效身份证件当场申领扫码开票单。|旅客|行程结束或支付退改签费后，可通过12306开票，也可凭本人有效证件在窗口或售票机取单。|购票人|通过12306购票的实际付款人，可凭本人有效证件和订单号在车站窗口取单。|代办人|旅客、购票人以外的第三人线下代办退改签，需当场取单，再用12306移动端扫码开票。|票面|既有电子客票样式。|新增样式可自主选择，报销系统应兼容两种版式。|办理渠道|线上订单|窗口或自动售票机办理退改签须注意当场申领要求。|报销|扫码开票单用于开票，报销入账应取得电子客票。|抬头|核对购买方名称、统一社会信用代码及行程。|查重|关联原订单、改签及退票费用，避免重复报销。|平台|区分平台服务费发票与铁路电子客票。',
'Rail e-invoices now come in an additional format|Passengers, paying purchasers and agents follow different procedures. Third-party ticket platforms may not issue, deliver or offer downloads of rail e-invoices.|Collect the slip immediately|Agents handling refunds or changes at the station need the passenger’s valid ID.|Passenger|After travel or payment of a change or refund fee, use 12306 or collect a QR slip with valid ID.|Purchaser|The person who paid on 12306 may present their ID and order number at the station counter.|Agent|A third party handling a change or refund in person must collect the slip immediately and scan it in the 12306 app.|Format|Existing rail e-invoice.|Travellers may choose the additional format. Support both in expense systems.|Channel|Online orders|For changes and refunds at counters or machines, collect the slip on the spot.|Expenses|Use the slip to obtain the actual e-invoice for accounting.|Buyer details|Verify the buyer’s name, unified social credit code and itinerary.|Duplicates|Match fees and refunds to the original order.|Platforms|Separate booking service invoices from rail e-invoices.'],
['exports','vat','industry burden evidence','10.12','2027-04-01','财政部 税务总局公告2026年第29号','MOF and STA Bulletin 29 (2026)',[15],
'新能源汽车出口退税率由13%降至9%|附件一所列新能源汽车退税率下调4个百分点，附件二所列电子烟设备装置等产品取消增值税出口退税。|报关单出口日期决定适用政策|跨期合同须重新测算可退税额和报价。|商品归类|逐项匹配两个附件的商品编码和名称。|时间界限|按报关单注明的出口日期判断，不以签约、收款或开票日替代。|区分税种|涉及消费税的产品继续适用出口消费税退（免）税政策。|附件一|新能源汽车13%。|2027年4月1日起为9%。|附件二|按调整前适用政策办理。|取消增值税出口退税，具体征免税处理还需结合出口业务类型判断。|利润|退税率降幅不能直接等同于毛利率降幅。|合同|明确延迟出口时退税差额由谁承担。|资金|按预计出口日期重排退税回款计划。|复核|对临界日期订单留存报关单和商品归类依据。',
'VAT export rebate on listed new energy vehicles falls from 13% to 9%|Annex 1 cuts the rate by four percentage points. Annex 2 removes VAT export rebates for listed products including e-cigarette devices.|Customs export date governs|Revisit pricing and expected refunds for orders spanning the change.|Products|Match tariff codes and descriptions to both annexes.|Timing|Use the export date on the customs declaration regardless of contract, payment or invoice date.|Consumption tax|Existing export exemptions and refunds for consumption tax continue.|Annex 1|13% for listed vehicles.|9% from 1 April 2027.|Annex 2|Prior rules apply.|No VAT export rebate. Assess the underlying VAT treatment separately.|Margins|The rate cut does not translate directly into an equal fall in gross margin.|Contracts|Allocate the cost of delayed shipments.|Cash flow|Reforecast refunds by export date.|Evidence|Retain customs declarations and classification records.'],
['penalties','admin','filing evidence burden','11.01','2026-11-01','全国税务行政处罚裁量基准（2026年版）','National tax penalty guidelines (2026)',[0],
'全国统一处罚裁量基准，如何判断首违不罚|首违按自然年度判断。另有8项轻微违法行为适用专门清单，须逐项满足改正时点及危害后果等条件。|保留改正时间证据|收到限期改正通知后，记录送达日、期限及完成时间。|核事项|核对具体行为是否列入14项首违不罚事项或8项轻微不罚事项。|核年度|首违按当年1月1日至12月31日首次发生判断，仍须满足该事项其他条件。|核后果|轻微不罚清单要求发现前主动改正或责令期限内改正，且没有造成危害后果。|适用范围|六大区域分别制定统一基准。|全国统一基准总体分轻微、较轻、一般、较重、严重五档。|偷税裁量|查看行为发生时适用规则。|综合五年内处罚次数、少缴金额及比例等因素，分四档。|补税|主动补税不当然免罚，符合条件时可在相应档次内适用最低倍数。|证据|保存更正回执、缴款书和通知书。|跨区|按主体核实历史记录，避免分支机构各自判断。|整改|分别核对收入入账和员工薪酬扣缴。','National tax penalty guidelines define a first offence by calendar year|Eight minor offences have separate relief conditions, including timely correction and absence of harm.|Document corrective action|Record service, deadline and completion dates.|Scope|Check the 14 first-offence items and the separate list of eight minor offences.|Year|Check the first occurrence from January to December and all other applicable conditions.|Harm|Minor-offence relief requires correction before detection or within the prescribed period and no harmful consequences.|Coverage|Six regional frameworks.|Five general levels under national guidelines.|Tax evasion|Check the rules applicable to the conduct.|Four bands reflect prior penalties over five years, tax underpaid and its proportion, among other factors.|Payment|Repayment does not guarantee relief. The lowest multiplier in the applicable band may be available.|Evidence|Retain amended returns, receipts and notices.|Branches|Check records by taxpayer.|Controls|Review revenue and payroll withholding separately.'],
['audit','iit','payment evidence burden','11.27','2026-02','国家税务总局朝阳市税务局第二稽查局','Chaoyang Second Tax Inspection Bureau',[1],
'稽查通报｜私户收款隐匿收入，账外发薪漏扣个税|辽宁税务部门披露代理记账机构案件。机构被追缴税费、加收滞纳金并处罚款合计40.54万元，另向7名员工追缴个税3.73万元。|两笔金额分属不同主体|2026年2月作出处理处罚决定，11月公开。|线索|相关部门移交线索后，稽查局调查2022至2024年的业务。|收入|机构以私人账户收款、账簿少列收入并虚假申报，少缴增值税等21.95万元。|工资|部分隐匿收入用于支付工资、薪金，未按规定扣缴个税3.73万元。|机构|少缴税费21.95万元。|追缴、滞纳金及罚款合计40.54万元，已包括少缴税费。|员工|7人取得账外工资薪金。|另行追缴个人所得税3.73万元。|收款|将客户合同、回款账户与收入明细匹配。|申报|核对未开票收入与增值税申报数据。|工资|用实际发放记录核对工资表及个税扣缴明细。|信用|机构及实际控制人被列为重点监管对象并扣减信用积分。',
'Tax investigation — Undisclosed receipts funded off-book payroll|The agency faced RMB 405,400 in tax, late fees and penalties. Seven employees separately owed RMB 37,300 in individual income tax.|Separate liabilities|Decision in February 2026, disclosed in November.|Referral|Investigators examined transactions from 2022 to 2024 following a referral.|Receipts|The agency concealed receipts in personal accounts and understated revenue, underpaying VAT and other charges by RMB 219,500.|Payroll|It paid wages from concealed receipts without withholding RMB 37,300 in individual income tax.|Agency|RMB 219,500 underpaid.|The total of RMB 405,400 includes the underpayment.|Employees|Seven received off-book pay.|A separate RMB 37,300 was recovered.|Receipts|Trace contracts to bank receipts and revenue.|Returns|Reconcile uninvoiced sales to VAT returns.|Payroll|Compare actual payments to payroll and withholding returns.|Credit|The agency and its controller faced enhanced supervision and lost credit points.']
];
const officialLinks={"0":"https://fgk.chinatax.gov.cn/zcfgk/c100015/c5252757/content.html","1":"https://liaoning.chinatax.gov.cn/art/2026/11/27/art_25_179681.html","15":"https://szs.mof.gov.cn/zhengcefabu/202610/t20261012_4002592.htm","19":"https://fgk.chinatax.gov.cn/zcfgk/c100012/c5254274/content.html","20":"https://fgk.chinatax.gov.cn/zcfgk/c102416/c5254256/content.html","23":"https://fgk.chinatax.gov.cn/zcfgk/c100012/c5254020/content.html","28":"https://fgk.chinatax.gov.cn/zcfgk/c100012/c5253359/content.html"};
function fourth(en){
 return quarterFour.map(([id,key,impact,date,start,cn,eng,refs,z,e])=>{
 const a=(en?e:z).split('|'), audit=id==='audit';
 const taxName={vat:['增值税','VAT'],consumption:['消费税','Consumption Tax'],admin:['税收征管','Tax administration'],iit:['个人所得税','Individual Income Tax']}[key][+en];
 const pairs=i=>[a[i],a[i+1]];
 return [id,key,taxName,impact,date+' · '+(audit?(en?'Case':'稽查'):id==='penalties'?(en?'Effective':'施行'):(en?'Policy':'政策')), ...a.slice(0,4),en?eng:cn,start,a[1],a[3],[4,6,8].map(pairs),[10,13].map(i=>a.slice(i,i+3)),[16,18,20,22].map(pairs),'','',refs.map(n=>[(en?{19:'Filing rules and forms',20:'Consumption tax rules',23:'VAT return and instructions',28:'Rail e-invoice rules',15:'Export rebate product lists',0:'STA guidance on penalties',1:'Liaoning tax investigation report'}:{19:'征管公告及申报表',20:'消费税政策及附件',23:'增值税申报表及填表说明',28:'铁路电子客票公告及票样',15:'出口退税公告及产品清单',0:'税务总局裁量基准解读',1:'辽宁税务局案件通报'})[n],officialLinks[n],en?'Official source':'官方来源'])];
 });
}
  let q4=new URLSearchParams(location.search).get('q')!=='3';
  const clone=v=>JSON.parse(JSON.stringify(v));
  const ZH=clone(P);
  const byId=id=>ZH.find(p=>p[0]===id);
  const make=(id,v)=>{const p=clone(byId(id));Object.entries(v).forEach(([k,val])=>p[+k]=val);return p};
  const EN=[
    make('withholding',{
      2:'VAT',4:'Issued Sep 3 · Effective Nov 1',5:'VAT withholding on payments by domestic entities to individuals',
      6:'For seven specified services, a domestic payer must withhold VAT and associated taxes and surcharges when the individual’s sales amount per transaction (day) reaches RMB 1,000 and the tax has not already been paid.',
      7:'The party responsible for filing changes',8:'Affects net payment, tax clauses and next-month filing',9:'MOF and STA Bulletin [2026] No. 28',10:'Nov 1, 2026',
      11:'From November 1, 2026, a domestic entity purchasing any of seven specified services from an individual must determine, when making payment, whether it is required to withhold VAT and associated taxes and surcharges. A withholding return may still be required even when no tax is due.',
      12:'The per-transaction VAT threshold is RMB 1,000. Aggregate all consideration paid by one payer to the same individual for the same transaction or day. If the threshold is met and the individual has not paid the tax, the payer withholds upon payment.',
      13:[['Covered services','R&D, software, design, consulting, radio/film/TV production, cultural and education services.'],['Threshold and aggregation','The threshold is RMB 1,000 per transaction/day, inclusive. Aggregate all same-day consideration paid by one payer to the same individual.'],['Withholding and exception','Withhold on payment when the threshold is met and tax remains unpaid. Transactions covered by platform-assisted filing rules are excluded.']],
      14:[['Responsible party','The individual generally filed under the previous rules.','The domestic payer withholds and files when the conditions are met.'],['Threshold','Earlier thresholds varied by location and period.','The threshold is RMB 1,000 per transaction/day; meeting it triggers the withholding review.'],['Nil-tax filing','No withholding arose below the threshold or after the individual paid.','For covered transactions the payer must still file if sales fall below the threshold, an exemption applies or the individual has paid.']],
      15:[['Net payment','Tax is withheld from the payment. Contracts should specify whether the price is tax-inclusive, who bears the tax and the net amount payable.'],['Filing','The tax period is one month. File the withholding return and remit the tax within the first 15 days of the following month.'],['Associated taxes and surcharges','Withhold urban maintenance and construction tax, education surcharge and local education surcharge together with VAT.'],['Records and corrections','Retain identity, transaction, payment, exemption and tax-payment evidence; amend the original withholding return for price reductions, cancellation or refunds.']],
      16:'RMB 100,000 consulting fee paid to an individual',
      17:'A domestic company purchases consulting services from a resident individual for RMB 100,000, well above the RMB 1,000 per-transaction/day threshold. Before payment, determine the sales amount under the contract’s tax-inclusive terms and verify exemptions and prior tax payment. If withholding applies, withhold VAT and surcharges upon payment and file in the following month. Split payments to the same individual by the same payer on the same day must be aggregated and cannot each use the RMB 1,000 threshold.'
    }),
    make('dividend',{
      2:'Individual Income Tax',4:'Effective Sep 1',5:'20% IIT reinstated on dividends received by foreign individuals',
      6:'Foreign individuals receiving dividends from foreign-invested enterprises are subject to 20% IIT withholding by the paying enterprise.',7:'Direct reduction in after-tax return',8:'New withholding and filing controls for paying enterprises',9:'MOF and STA Bulletin [2026] No. 27',10:'Sep 1, 2026',
      11:'The former exemption for dividends received by foreign individuals from foreign-invested enterprises no longer applies. Profit distribution, payment and IIT withholding should be controlled in one process.',
      12:'The paying enterprise generally withholds at 20%. If it fails to withhold, the individual remains responsible for paying the tax.',
      13:[['Income covered','Dividends and profit distributions received by a foreign individual from a foreign-invested enterprise.'],['Withholding agent','The foreign-invested enterprise that actually pays the dividend.'],['Timing','File within 15 days after the month of payment; if not withheld, the individual pays by June 30 of the following year.']],
      14:[['Tax treatment','Eligible dividends could qualify for exemption.','Dividend income is subject to a 20% rate.'],['Enterprise obligation','The enterprise generally had no IIT withholding for this item.','Withhold upon payment and file by the 15th of the following month.'],['Individual payment','No corresponding make-up payment arrangement.','If not withheld, the individual must pay within the prescribed period.']],
      15:[['After-tax proceeds','For the same gross dividend, the foreign individual receives less cash after tax.'],['Distribution resolution','Specify gross amount, withholding treatment and currency conversion.'],['Filing date','Withholding follows actual payment, not merely the resolution date.'],['Cross-border records','Retain identity, shareholding, resolutions, bank records and tax filings.']],
      16:'RMB 1 million dividend paid to a foreign shareholder',17:'A company pays a gross dividend of RMB 1 million to a foreign individual shareholder. Absent other relief, IIT is RMB 200,000 at 20%, net payment is RMB 800,000, and the company files by the 15th of the following month. If the company does not withhold, the individual remains liable to pay within the statutory deadline.'
    }),
    make('restricted',{
      2:'Individual Income Tax',4:'Effective Aug 28',5:'Tighter cost-basis reporting for transfers of restricted shares',
      6:'For newly registered restricted shares whose cost basis was not reported as required, IIT is withheld and prepaid at 20% of gross transfer proceeds.',7:'Cost records determine the tax withheld and prepaid',8:'Tax reconciliation due by June 30 of the following year',9:'MOF, STA and CSRC Bulletin [2026] No. 26',10:'Aug 28, 2026',
      11:'Tax on restricted-share transfers now depends not only on proceeds but also on whether the cost basis entered the reporting chain on time. Missing cost data results in provisional withholding on gross proceeds.',
      12:'Where the cost basis for newly registered restricted shares was not reported, the securities institution may not estimate the cost and must withhold and prepay IIT at 20% of gross proceeds.',
      13:[['Identify the shares','Confirm whether the shares are newly registered restricted shares covered by the announcement.'],['Report cost basis','Submit genuine and complete supporting documents for original cost as required.'],['Annual settlement','If provisional and final tax differ, settle by June 30 of the year after transfer.']],
      14:[['Missing cost basis','Historical practices could differ.','Withhold and prepay IIT at 20% of gross transfer proceeds.'],['Withholding channel','Existing securities settlement procedures applied.','The securities institution withholds and prepays tax under the revised reporting rules.'],['Reconciliation','Correction procedures were less explicit.','The individual may reconcile the tax using valid cost evidence by the following June 30.']],
      15:[['Upfront cash tax','Missing cost data can materially increase tax withheld at transfer.'],['Evidence','Acquisition agreements, payment records and registration documents must reconcile.'],['Reporting deadline','Cost reporting should be completed before disposal, not reconstructed afterward.'],['Settlement','Track transfers requiring a refund or additional payment.']],
      16:'RMB 5 million transfer with unreported cost basis',17:'A listed company completes initial registration after August 28, 2026 but does not report the individual shareholder’s cost basis as required. On a later transfer for RMB 5 million, the securities institution deducts neither cost nor expenses and provisionally withholds RMB 1 million at 20%. After obtaining lawful cost evidence, the individual completes settlement by June 30 of the following year.'
    }),
    make('vatboundary',{
      2:'VAT',4:'Issued Aug 27 · Effective Sep 1',5:'Input VAT treatment clarified for specified non-taxable transactions',
      6:'The rules clarify the treatment of insurance proceeds, donations, damages for breach of contract, transfers of claims, sales discounts and waivers of VAT exemptions or reductions.',7:'The scope of required input VAT adjustments is refined',8:'The rules also affect sales-discount invoicing and waivers of VAT relief',9:'MOF and STA Bulletin [2026] No. 25',10:'Sep 1, 2026',
      11:'The announcement aligns several VAT-law transition issues. Companies should review each transaction type rather than treating all non-taxable receipts alike.',
      12:'Six categories—including insurance proceeds, donations received and qualifying damages for breach of contract—are not treated as non-taxable transactions that require input VAT to be disallowed. Four specified categories remain subject to that treatment.',
      13:[['Classify the receipt','Separate insurance recoveries, donations, damages, free services and debt transfers.'],['Trace actual use','Determine how purchased goods or services are actually used and whether credit conditions are met.'],['Check documents','Review discount invoicing and filings for waiving incentives.']],
      14:[['Input VAT','It was unclear whether input VAT had to be adjusted for certain non-taxable receipts.','Six categories do not require disallowance; four specified categories remain within the disallowance rule.'],['Acquisition of real property','The acquisition concept could be interpreted narrowly.','It covers purchase, donation, investment, self-construction, debt settlement and restructuring.'],['Sales discounts','The existing invoicing rule continued to apply.','A discount not shown in the amount field of the same invoice cannot reduce taxable sales.']],
      15:[['Input VAT','Reduces mechanical reversals for insurance recoveries, donations and qualifying damages.'],['Historical items','Unprocessed transactions from January through August 2026 may follow the new announcement.'],['Invoice controls','Commercial discounts must be shown in the amount field of the same invoice.'],['Waiver of incentives','A written statement must specify the start date and be filed.']],
      16:'Damages received where no taxable transaction occurred',17:'A company receives damages because the counterparty failed to perform and no taxable transaction occurred. This receipt is not a non-taxable transaction that requires input VAT to be disallowed. The company should therefore not reverse all related input VAT solely because it received damages. Retain the contract, evidence of breach, payment records and evidence of how the relevant purchases were used.'
    }),
    make('battery',{
      2:'Consumption Tax',4:'Issued Jul 16 · Adjusted Sep 1',5:'Consumption tax reinstated on certain batteries',
      6:'Specified batteries are taxed at 2% from September 2026 and 4% from September 2027; selected new battery products remain temporarily exempt.',7:'Pricing and margins are directly affected',8:'Classification, tax-paid raw-material ledgers and test reports are critical',9:'MOF, GACC and STA Bulletin [2026] No. 20',10:'Sep 1, 2026',
      11:'The rate changes and administrative rules take effect together. Manufacturers must classify products, use the correct invoice codes, maintain ledgers for consumption tax paid on qualifying raw materials and support exemptions with test reports.',
      12:'Listed batteries are taxed at 2% from September 2026 and 4% from September 2027. Exempt products must meet the prescribed national standards.',
      13:[['Classify products','Use technical parameters and national standards to distinguish taxable and exempt products.'],['Compute tax','Verify credits for tax paid on qualifying inputs used in continuous production.'],['File and retain','Use correct invoice codes, maintain credit ledgers and retain test reports.']],
      14:[['Tax rate','Specified batteries were previously exempt.','2% from Sep 2026, rising to 4% from Sep 2027.'],['New battery types','They were not covered by this round of relief.','Certain new batteries are exempt through the end of 2028.'],['Deduction records','Existing administrative rules applied.','A dedicated ledger and prescribed evidence are required to deduct consumption tax paid on qualifying raw materials.']],
      15:[['Tax-inclusive pricing','The new consumption tax may compress gross margin.'],['Tax-paid raw-material deduction','Consumption tax paid on raw materials may be deducted only where the continuous-production and documentation requirements are met.'],['Technical standards','Exemption depends on compliance with national standards and supporting test reports.'],['Return filing','Exempt products must be reported in the consumption tax exemption schedule.']],
      16:'Cells assembled into battery clusters and then an energy-storage system',17:'A company buys lithium-ion cells, assembles them into battery clusters, and integrates electrical, thermal-management, fire-protection and control systems into an energy-storage system. The battery cluster is a taxable battery pack; consumption tax is due at production, with qualifying input tax deductible by quantity used. The complete energy-storage system is equipment made with batteries and is not itself a taxable battery product.'
    }),
    make('trust',{
      2:'Individual Income Tax',4:'Issued Jul 24',5:'New individual income tax rules for offshore trusts',
      6:'The rules cover the contribution of assets to a trust, income arising during the trust term and distributions, with a 90-day compliance window for specified historical matters.',7:'Reporting obligations now extend across the trust life cycle',8:'Resident individuals generally file from Mar 1 to Jun 30 of the following year',9:'MOF and STA Bulletin [2026] No. 21',10:'Relevant matters for tax year 2026',
      11:'Tax exposure is no longer assessed only when an offshore trust makes a distribution. Contributing assets to the trust, income arising during the trust term, termination, changes in status and specified benefits may each create tax filing obligations.',
      12:'When assets are contributed to the trust, a resident individual calculates income from the transfer of property as market value less original cost and allowable expenses. Trust income is reported annually whether or not distributed; income already taxed is not taxed again when distributed.',
      13:[['Identify the parties','Determine settlor, trustee, beneficiaries and control relationships.'],['Separate the stages','Analyse settlement, income accrual, asset disposals and distributions.'],['File on time','Resident individuals generally file from March 1 to June 30 of the following year.']],
      14:[['Tax point','Practice often focused on actual distributions.','Settlement, annual income and distributions are addressed separately.'],['Disclosure','No unified trust-specific package.','Trust documents, assets, income and distributions must be supported.'],['Historical matters','Consequences of late reporting were uncertain.','Specified matters may be regularised within the 90-day window.']],
      15:[['Settlement','Tax property-transfer income on market value less original cost and allowable expenses.'],['Ongoing income','Report annually by income category whether or not cash is distributed.'],['Non-deductible fees','Trustee, management, legal and investment-advisory fees do not reduce taxable ongoing income.'],['Historical matters','Eligible historical items should be handled within 90 days; annual filing is generally Mar 1–Jun 30.']],
      16:'Resident individual settles offshore financial assets into a trust',17:'A resident individual settles offshore financial assets with a market value of RMB 10 million, original cost of RMB 6 million and RMB 200,000 of allowable expenses. Property-transfer income on settlement is RMB 3.8 million. Subsequent dividends and disposal gains earned by the trust are reported annually according to their nature even if not distributed. Trust management, legal and investment-advisory fees cannot reduce taxable ongoing income.'
    }),
    make('reorg',{
      2:'Enterprise Income Tax',4:'Issued Jul 8',5:'Special corporate income tax treatment refined for mergers and demergers',
      6:'Where relevant resident corporate shareholders holding more than 50% in aggregate agree with the reorganisation parties, the qualifying portion may use special tax treatment.',7:'Unanimous shareholder election no longer required',8:'Shareholder scope and the 12-month holding period remain critical',9:'STA Bulletin [2026] No. 13',10:'Reorganisations occurring on or after Jan 1, 2026',
      11:'The revised rules permit qualifying shareholders and the corresponding assets and liabilities to use special tax treatment without making the entire transaction tax-deferred.',
      12:'Relevant resident corporate shareholders holding more than 50% in aggregate may elect special treatment for their corresponding portion; the remainder follows general tax treatment.',
      13:[['Map shareholders','Identify resident corporate shareholders and their aggregate ownership.'],['Document agreement','The reorganisation parties and qualifying shareholders should evidence their election in writing.'],['Monitor conditions','Track the 5% threshold, top-ten shareholders and the 12-month holding requirement.']],
      14:[['Election','Often interpreted as requiring all parties to elect consistently.','More than 50% aggregate ownership may elect for a proportionate portion.'],['Scope','The transaction was generally treated as one whole.','Treatment may be split by shareholder and corresponding assets/liabilities.'],['Post-closing compliance','Legacy reporting rules applied.','Undertakings and holding conditions require continuing monitoring.']],
      15:[['Current tax','The qualifying portion may defer income and reduce immediate cash tax.'],['Tax basis','The acquiring entity determines basis separately for special and general portions.'],['Book-tax difference','Mixed treatment increases tax-adjustment complexity.'],['Evidence consistency','Agreements, valuations, registers and filings must map to the same allocation.']],
      16:'Absorption merger with 60% of resident corporate shareholders agreeing',17:'Company A absorbs Company B. B’s assets and liabilities have a tax basis of RMB 10 million and fair value of RMB 18 million. Resident corporate shareholders holding 60% agree with the reorganisation parties and all other conditions are met. The 60% portion uses special treatment; the remaining 40% uses general treatment, producing current transfer income of RMB 3.2 million. A determines tax basis separately for the two portions.'
    }),
    make('exchange',{
      2:'Enterprise Income Tax',4:'Issued Jul 31',5:'Instalment recognition of gains from qualifying non-monetary asset exchanges',
      6:'Eligible integrated-circuit and industrial-machine-tool enterprises may recognise exchange gains evenly over no more than five years; early disposal ends the deferral.',7:'Defers part of the current corporate income tax cash outflow',8:'Limited to qualifying enterprises and transactions occurring in 2026–2028',9:'MOF and STA Bulletin [2026] No. 23',10:'Transactions in 2026–2028',
      11:'The relief addresses tax on an accounting gain where little cash is received; it is a timing deferral, not an exemption. Eligibility and a five-year roll-forward ledger are essential.',
      12:'Exchange gains may be recognised evenly over up to five years. Losses cannot be spread, and early disposal of the acquired asset accelerates remaining gain.',
      13:[['Confirm eligibility','The entity must be a specified integrated-circuit or industrial-machine-tool enterprise.'],['Confirm transaction','Verify a non-monetary asset exchange within the prescribed period.'],['Track the asset','Monitor disposal, deregistration and other acceleration events.']],
      14:[['Gain recognition','Recognised in full in the exchange year.','May be recognised evenly over no more than five years.'],['Exchange loss','Recognised under general CIT rules.','Cannot be elected into instalment treatment.'],['Early disposal','Handled under ordinary disposal rules.','Any unrecognised balance is accelerated.']],
      15:[['Cash flow','Tax payment is better aligned with future operating periods.'],['Eligibility boundary','Entity, period and transaction type must all qualify.'],['Deferral ledger','Track annual recognition, remaining balance and asset status.'],['Exit risk','Early transfer or cessation makes the deferred balance due.']],
      16:'RMB 5 million exchange gain spread over five years',17:'A qualifying enterprise recognises a RMB 5 million exchange gain and elects a five-year straight-line inclusion, generally RMB 1 million per year. If it disposes of the acquired asset in year three, the remaining unrecognised gain is accelerated under the announcement.'
    }),
    make('voc',{
      2:'Environmental Protection Tax',4:'Issued Jul 8 · Pilot from Jan 2027',5:'Pilot environmental protection tax on VOC emissions',
      6:'The first phase covers eight industries and links tax reductions to environmental performance ratings.',7:'VOC emissions become the tax base',8:'Monitoring, calculation and rating evidence must be prepared early',9:'Caishui [2026] No. 50',10:'Jan 1, 2027',
      11:'Enterprises in the first eight industries that are subject to pollutant-discharge permits and whose permits identify VOC emissions calculate taxable emissions by source. One pollution equivalent is 0.95 kg, with a local rate of RMB 8–12 per equivalent.',
      12:'Tax payable = taxable emissions ÷ 0.95 kg × local rate. Grade A and B enterprises pay 50% and 75% of the computed tax respectively; reporting anomalies may remove relief and trigger stricter estimation.',
      13:[['Confirm taxpayer','Check industry classification, permit status and whether the permit identifies VOC emissions.'],['Calculate emissions','Use the prescribed source list and material balance, monitoring or coefficient methods, excluding the 18 specified substances.'],['File and claim relief','Generally file quarterly within 15 days after quarter-end; fugitive equipment leaks may be reported annually.']],
      14:[['Taxable pollutant','VOCs were not subject to the unified pilot.','Eight industries enter the pilot from 2027.'],['Tax base','Primarily used for environmental regulation.','Measured emissions directly determine tax.'],['Performance incentive','Ratings mainly affected regulatory treatment.','Grade A pays 50%; Grade B pays 75%.']],
      15:[['Formula','Divide taxable emissions by 0.95 kg and multiply by the locally selected RMB 8–12 rate.'],['Filing cycle','Generally quarterly; fugitive equipment-leak sources may file annually.'],['Rating relief','Grade A pays 50% and Grade B 75%; under-reporting or fabricated data can disqualify relief.'],['Data risk','Omitted sources, material under-reporting or false data may cause certain emissions to be calculated at 1.5 times prescribed results.']],
      16:'Grade A enterprise with 9,500 kg of taxable emissions',17:'Assume a pilot-industry enterprise has 9,500 kg of taxable VOC emissions and a local rate of RMB 10 per pollution equivalent. Pollution equivalents are 9,500 ÷ 0.95 = 10,000, producing RMB 100,000 tax. If Grade A relief applies, tax payable is RMB 50,000. Under-reporting or fabricated data may remove the relief for that period.'
    }),
    make('advanced',{
      2:'VAT',4:'Issued Sep 4 · Applications from Sep',5:'Application for the 2026 advanced-manufacturing additional VAT offset list',
      6:'Eligible enterprises included in the annual list may apply an additional offset equal to 5% of current-period deductible input VAT against VAT payable.',7:'Inclusion in the list determines access to the relief',8:'The manufacturing-sales ratio and sell-process-repurchase arrangements are key review areas',9:'MIIT General Office Joint Finance Letter [2026] No. 418',10:'Applications accepted in batches through Apr 10, 2027',
      11:'The 2026 list retains the additional 5% VAT offset. Applicants must qualify as high and new technology enterprises, be general VAT taxpayers engaged in manufacturing, derive more than 50% of total sales from manufacturing activities and satisfy the 36-month tax-compliance requirement.',
      12:'Enterprises on the 2025 list with valid high-tech status may apply from September 2026; new applicants from October. Applications run from day 1 to day 10 each month, no later than April 10, 2027.',
      13:[['Entity qualification','A manufacturing general VAT taxpayer holding valid high-and-new-technology enterprise status in 2026.'],['Revenue threshold','2025 manufacturing sales must exceed 50% of total sales; sales linked to outsourced processing are excluded.'],['Application window','Existing list enterprises from Sep and new applicants from Oct, on days 1–10 monthly through Apr 10, 2027.']],
      14:[['Additional offset percentage','An additional 5% offset applied.','The percentage remains 5%.'],['Qualification','The previous year’s list-management process applied.','A new application and review are required for inclusion in the 2026 list.'],['Sell-process-repurchase arrangements','The treatment was less explicit.','Only input VAT attributable to the processing fee qualifies.']],
      15:[['Amount of relief','Once listed, the enterprise calculates an additional offset equal to 5% of current-period deductible input VAT.'],['Interruption','Enterprises on the 2025 list ceased to qualify from Apr 30, 2026 until admitted to the 2026 list under the transition rules.'],['Related-party transactions','Input VAT arising from transactions between head office and branches, or between enterprises under common control, is excluded.'],['Sell-process-repurchase arrangements','Where raw materials are sold, processed and repurchased, only input VAT attributable to the processing fee qualifies.']],
      16:'RMB 2 million of deductible input VAT for the current period',17:'An enterprise that satisfies all conditions and is included in the 2026 list has RMB 2 million of deductible input VAT for the current period. It may generally claim an additional RMB 100,000 offset against VAT payable. Before making the calculation, it must exclude input VAT arising from head office/branch and common-control transactions. For sell-process-repurchase arrangements, only the portion attributable to the processing fee qualifies.'
    }),
    make('land',{
      2:'Urban and Town Land Use Tax',4:'Issued Jul 27 · Adjusted Sep 1',5:'Phased withdrawal of land use tax relief for the energy and resources sectors',
      6:'Relief under certain superseded rules is reduced by 50% for one year and withdrawn from September 2027; land used for specified purposes remains exempt.',7:'Land holding costs increase in stages',8:'Use, location and title records determine eligibility for relief',9:'MOF and STA Bulletin [2026] No. 22',10:'Sep 1, 2026',
      11:'The policy does not remove all tax relief. It provides a one-year transition for relief granted under the superseded rules and restates exemptions for land used for specified production, safety and transport purposes.',
      12:'Land previously relieved under superseded rules receives a 50% reduction for one year and is then fully taxed; land meeting the newly listed use conditions remains exempt.',
      13:[['Identify the sector','Apply the separate provisions for the power, oil and gas, coal and other sectors.'],['Review each parcel','Classify each parcel by title, location and use as exempt, entitled to a 50% reduction, or fully taxable.'],['Update the tax records','From September 2026, update the land information reported for tax purposes and retain supporting evidence.']],
      14:[['Legacy relief','Multiple historical industry rules applied.','50% relief for one year, then full taxation.'],['Exempt land','Exemptions were dispersed across industry documents.','Specified production and safety-facility land is restated.'],['Administration','Could be assessed at whole-site level.','Eligibility is determined parcel by parcel based on use and location.']],
      15:[['Tax budget','Cost rises to 50% during transition and may reach 100% one year later.'],['Tax-source maintenance','Land-source and incentive records must be updated.'],['Evidence','Title, site plans, use descriptions and on-site conditions must agree.'],['Asset decisions','Leasing or a change of use may terminate exemption.']],
      16:'Previously exempt land with RMB 2 million annual tax',17:'An energy enterprise has land previously relieved under legacy rules, with normal annual tax of RMB 2 million. If within the transition, the tax is reduced by 50% from September 2026 through August 2027 and imposed in full thereafter. The annual liability must be apportioned by the applicable tax periods.'
    })
  ];

  const sourceLabels={
    '管理办法原文':'Administrative Measures','税务总局解读':'STA Interpretation','申报事项公告':'Filing Bulletin','起征点标准官方解读':'Official Threshold Guidance','政策原文':'Official Policy','税收政策原文':'Tax Policy','征收管理公告':'Administrative Bulletin','税务总局问答':'STA Q&A','所得税政策原文':'Income Tax Policy','征收管理规定':'Administrative Rules','征管公告原文':'Administrative Bulletin','官方政策解读':'Official Interpretation','年度名单通知':'Annual List Notice','基础优惠政策':'Underlying Incentive Policy','工信部政策页面':'MIIT Policy Page','试点实施办法':'Pilot Measures','部门答记者问':'Official Press Q&A',
    '德勤：转让上市公司限售股个税新规':'Deloitte: IIT rules for transfers of restricted shares','德勤：不得抵扣非应税交易边界':'Deloitte: Input VAT treatment of specified non-taxable transactions','德勤：电池产品消费税新规解读':'Deloitte: New consumption tax rules for batteries','毕马威：离岸信托个税新规':'KPMG: New IIT rules for offshore trusts','德勤：离岸信托个税新政解读':'Deloitte: New IIT rules for offshore trusts','德勤：重组企业所得税新政':'Deloitte: New corporate income tax rules for enterprise reorganisations'
  };
  const sourceTypes={'官方文件':'Official document','官方解读':'Official guidance','专业解读':'Professional insight'};
  EN.forEach((p,i)=>{p[18]=ZH[i][18].map(x=>[sourceLabels[x[0]]||x[0],x[1],sourceTypes[x[2]]||x[2]])});

  const $=s=>document.querySelector(s);
  const all=s=>[...document.querySelectorAll(s)];
  let lang='zh';
  let activeId=null;
  const copyInto=(target,source)=>{target.splice(0,target.length,...clone(source))};
  const ui={
    zh:{title:'SCPA｜2026 Q3 税收政策顾问简报',skip:'跳到主要内容',quarterLabel:'季度',guideLabel:'打开政策导览',firm:'上会会计师事务所（特殊普通合伙）',home:'季度首页',policies:'政策与解读',hero:'2026 第三季度<br><em>税收政策观察</em>',scope:'本期范围',subtitle:'第三季度重点税收政策与企业行动建议',search:'政策检索',tax:'税种',impact:'具体影响',reset:'清除筛选',section:'政策与解读',empty:'没有符合当前条件的政策，请调整筛选条件。',back:'返回季度首页',official:'查看官方原文',verdict:'顾问结论',nav:['适用范围与办理','前后对比','申报与税负','案例分析','依据与入口'],heads:['适用范围与办理要点','政策前后对比','对纳税人的具体影响','案例分析','政策依据与延伸阅读'],table:['事项','原口径 / 原安排','新口径 / 新安排'],facts:['税种','文件编号','关键日期','执行时间'],step:'判断',footer:'<strong>SCPA | 上会会计师事务所（特殊普通合伙）</strong><br>2026 年第三季度税收政策顾问简报',disclaimer:'本材料不替代结合具体事实出具的专业意见。<br>政策与公开资料以主管机关最新发布为准。',guideTitle:'你好，我是“小税点”',guideText:'按税种缩小范围，或直接打开重点政策。',guide:['只看增值税政策','只看个人所得税政策','打开自然人增值税解读'],toggle:'EN',toggleLabel:'Switch to English',caseOfficialQ:['官方问答案例摘编','根据国家税务总局公开问答整理，保留核心交易事实与处理口径，文字为便于阅读作了精简。'],caseOfficialI:['官方解读案例摘编','根据国家税务总局政策解读所附案例整理，保留核心数据与处理结论，文字为便于阅读作了精简。'],caseIllustrative:['顾问测算示例','依据政策条款设置，用于说明适用条件、计算方法和申报影响；具体交易应结合事实、合同及凭证资料另行判断。']},
    en:{title:'SCPA | Q3 2026 China Tax Policy Brief',skip:'Skip to main content',quarterLabel:'Quarter',guideLabel:'Open tax policy guide',firm:'Shanghai Certified Public Accountants (Special General Partnership)',home:'Quarter overview',policies:'Policies & analysis',hero:'Q3 2026<br><em>China Tax Policy Brief</em>',scope:'Coverage',subtitle:'Key tax developments and recommended business actions',search:'Find a policy',tax:'Tax category',impact:'Business impact',reset:'Clear filters',section:'Policies & analysis',empty:'No policies match these filters. Adjust the selections and try again.',back:'Back to quarter overview',official:'View official source',verdict:'Advisory conclusion',nav:['Scope & actions','Before and after','Filing & tax impact','Case analysis','Sources'],heads:['Scope and action points','Policy comparison','Practical impact on taxpayers','Case analysis','Authorities and further reading'],table:['Topic','Previous position','New position'],facts:['Tax','Reference','Key date','Effective date'],step:'Point',footer:'<strong>SCPA | Shanghai Certified Public Accountants (Special General Partnership)</strong><br>Q3 2026 China Tax Policy Brief',disclaimer:'This material does not constitute tax advice for any specific transaction.<br>Official policies and public guidance are subject to subsequent updates by the competent authorities.',guideTitle:'Hello, I am TaxDot',guideText:'Filter by tax category or open the priority item directly.',guide:['Show VAT policies','Show IIT policies','Open individual VAT withholding'],toggle:'中文',toggleLabel:'切换至中文版',caseOfficialQ:['Official Q&A case','Adapted from a public STA Q&A. The core facts and tax treatment are retained; the wording has been condensed for readability.'],caseOfficialI:['Official interpretation case','Adapted from a case in an STA policy interpretation. The core figures and conclusions are retained; the wording has been condensed for readability.'],caseIllustrative:['Advisory illustration','Prepared by reference to the policy provisions to explain scope, calculation and filing implications. A specific transaction requires a separate review of its facts, contracts and supporting documents.']}
  };
  const filterOptions={
    zh:[['全部税种','增值税','企业所得税','个人所得税','消费税','环境保护税','城镇土地使用税'],['全部影响','税负与现金流','申报与缴税期限','代扣代缴','资料与凭证','重组与资本交易','行业专项政策']],
    en:[['All taxes','VAT','Enterprise income tax','Individual income tax','Consumption tax','Environmental protection tax','Urban and town land use tax'],['All impacts','Tax and cash flow','Filing and payment deadlines','Withholding','Records and evidence','Restructuring and capital transactions','Industry-specific policy']]
  };

  function setStatic(){
    const t=ui[lang];
    document.documentElement.lang=lang==='zh'?'zh-CN':'en';
    document.title=t.title;
    $('.skip').textContent=t.skip;$('.quarter').setAttribute('aria-label',t.quarterLabel);$('#guide').setAttribute('aria-label',t.guideLabel);
    $('.brand span').textContent=t.firm;
    const nav=all('.topbar nav a');nav[0].textContent=t.home;nav[1].textContent=t.policies;
    $('.hero h1').innerHTML=t.hero;$('.brief b').textContent=t.scope;$('.brief p').innerHTML=`<span class="date">2026.07.01—09.30</span><br>${t.subtitle}`;
    $('.filter-head h2').textContent=t.search;all('.field label')[0].textContent=t.tax;all('.field label')[1].textContent=t.impact;$('#reset').textContent=t.reset;
    $('.section-head h2').textContent=t.section;$('#empty').textContent=t.empty;
    const foot=all('.footer div');foot[0].innerHTML=t.footer;foot[1].innerHTML=t.disclaimer;
    $('#back').textContent=t.back;$('#official').textContent=t.official;$('.verdict b').textContent=t.verdict;
    all('.article-nav a').forEach((x,i)=>x.textContent=t.nav[i]);
    all('.article-body section>h2').forEach((x,i)=>x.textContent=t.heads[i]);
    all('.compare th').forEach((x,i)=>x.textContent=t.table[i]);
    $('#tray h3').textContent=t.guideTitle;$('#tray p').textContent=t.guideText;all('.guide-option').forEach((x,i)=>x.textContent=t.guide[i]);
    const opt=filterOptions[lang];all('#tax option').forEach((x,i)=>x.textContent=opt[0][i]);all('#impact option').forEach((x,i)=>x.textContent=opt[1][i]);
    $('#langToggle').textContent=t.toggle;$('#langToggle').setAttribute('aria-label',t.toggleLabel);
    const en=lang==='en';
    $('.section-head p').textContent='2026.07.01—09.30';
    const selectedTax=tax.value;
    tax.querySelector('[value="admin"]')?.remove();
    if(q4){
      const date='2026.10.01—12.15';
      document.title=t.title.replace('Q3','Q4');
      $('.hero h1').innerHTML=t.hero.replace('Q3','Q4').replace('第三','第四');
      foot[0].innerHTML=t.footer.replace('Q3','Q4').replace('第三','第四');
      $('.section-head p').textContent=date;
      $('.brief p').innerHTML='<span class="date">'+date+'</span><br>'+(en?'Interim edition · Year-end filings and 2027 changes':'截至12月15日 · 年末申报与2027年新规');
      tax.add(new Option(en?'Tax administration':'税收征管','admin'));
      tax.value=selectedTax;
      $('.section-head h2').textContent=en?'Policies and enforcement':'政策与稽查';
      const guide=all('.guide-option')[1];
      guide.textContent=en?'Open the payroll investigation':'查看私户收款稽查案';
      guide.dataset.guide='audit';
    }else all('.guide-option')[1].dataset.guide='iit';
    for(const opt of [...tax.options,...impact.options]){
      opt.hidden=opt.value!=='all'&&!P.some(p=>opt.parentNode===tax?p[1]===opt.value:p[3].split(' ').includes(opt.value));
    }
  }
  function caseNote(id){const t=ui[lang];return id==='battery'?t.caseOfficialQ:id==='reorg'?t.caseOfficialI:t.caseIllustrative}
  function renderDetail(id,anchor){
    const p=P.find(x=>x[0]===id);if(!p)return;activeId=id;const t=ui[lang];
    setStatic();
    const en=lang==='en',audit=id==='audit',custom=q4&&id!=='withholding';
    for(const el of all('#fullcase,.article-nav a[href="#fullcase"]'))el.style.display=q4?'none':'';
    if(custom){
      const labels=audit?(en?['Facts','Amounts recovered','Control checks']:['案件经过','处理结果','企业自查']):(en?['Scope','Rules by category','Business checklist']:['适用条件','分类与衔接','企业复核建议']);
      labels.forEach((v,i)=>{all('.article-nav a')[i].textContent=all('.article-body section>h2')[i].textContent=v});
      (audit?(en?['Party','Finding','Outcome']:['主体','查实情况','处理结果']):(en?['Item','Rule','Application']:['事项','适用口径','办理与衔接'])).forEach((v,i)=>all('.compare th')[i].textContent=v);
      $('.verdict b').textContent=en?'Key point':'关键提示';
    }
    $('#title').textContent=p[5];$('#lede').textContent=p[11];$('#verdict').textContent=p[12];$('#official').href=p[18][0][1];
    $('#facts').innerHTML=[[t.facts[0],p[2]],[t.facts[1],p[9]],[t.facts[2],p[4]],[t.facts[3],p[10]]].map(x=>`<div class="fact"><span>${x[0]}</span><b>${x[1]}</b></div>`).join('');
    $('#steps').innerHTML=p[13].map((x,i)=>`<div><span>${t.step} ${i+1}</span><b>${x[0]}</b><p>${x[1]}</p></div>`).join('');
    $('#comparison').innerHTML=p[14].map(x=>`<tr><td>${x[0]}</td><td>${x[1]}</td><td>${x[2]}</td></tr>`).join('');
    $('#effectsGrid').innerHTML=p[15].map(x=>`<div class="impact-box"><b>${x[0]}</b><p>${x[1]}</p></div>`).join('');
    const note=caseNote(id);$('#case').innerHTML=`<h3>${p[16]}</h3><p>${p[17]}</p><div class="case-meta"><span class="case-kind">${note[0]}</span><span>${note[1]}</span></div>`;
    $('#sourceList').innerHTML=p[18].map(x=>`<a href="${x[1]}" target="_blank" rel="noreferrer"><span>${x[0]}</span><span>${x[2]}</span></a>`).join('');
    home.classList.add('hidden');detail.classList.add('open');detail.setAttribute('aria-hidden','false');
    if(audit){const fields=all('#facts span');fields[1].textContent=en?'Authority':'查处机关';fields[3].textContent=en?'Decision':'处理时间'}
    if(['returns','review','trust'].includes(id)){
      for(const el of all('#fullcase,.article-nav a[href="#fullcase"]'))el.style.display='';
      $('#case').innerHTML='<h3>'+p[16]+'</h3><p>'+p[17]+'</p>';
    }
    if(custom&&!audit&&!['exports','penalties','trust'].includes(id)){
      all('.article-nav a')[1].textContent=all('.article-body section>h2')[1].textContent=en?'Before and after':'新旧政策对比';
      [en?'Topic':'事项',en?'Earlier rules / scope':'原安排或适用范围',en?'New rules / action':'新规及衔接'].forEach((v,i)=>all('.compare th')[i].textContent=v);
    }
    if(anchor)setTimeout(()=>$(anchor)?.scrollIntoView(),50);
  }
  openPolicy=function(id,anchor){renderDetail(id,anchor);scrollTo({top:0,behavior:'instant'})};
  function switchLanguage(next){
    lang=next;const en=lang==='en',src=en?EN:ZH;
    const data=q4?fourth(en):clone(src);
    if(q4){
      const carry=clone(src.find(p=>p[0]==='withholding'));
      carry[4]=en?'Sep 3 · Effective Nov 1':'09.03 发布 · 11.01 施行';
      carry[18]=carry[18].filter(x=>x[1].includes('chinatax.gov.cn'));
      data.splice(2,0,carry);
    }
    enrich(data,en);copyInto(P,data);setStatic();render();
    if(activeId&&detail.classList.contains('open'))renderDetail(activeId);
    try{localStorage.setItem('scpa-lang',lang)}catch(e){}
  }
  $('#langToggle').onclick=()=>switchLanguage(lang==='zh'?'en':'zh');
  $('.quarter').value=q4?'4':'3';
  $('.quarter').onchange=()=>{
    q4=$('.quarter').value==='4'; activeId=null;close();tax.value=impact.value='all';
    try{const u=new URL(location.href);u.searchParams.set('q',$('.quarter').value);u.hash='';history.replaceState(null,'',u)}catch{}
    switchLanguage(lang);scrollTo(0,0);
  };
  try{lang=localStorage.getItem('scpa-lang')==='en'?'en':'zh'}catch{}
  switchLanguage(lang);
})();
