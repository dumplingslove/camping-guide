// 2027 年夏季周末营位现查数据（2026-11-01 现查，华盛顿州 goingtocamp / 俄勒冈 ReserveAmerica；2026-11-07 现查霍雨林 Recreation.gov；2026-11-10 现查华盛顿州 8/7 周六 goingtocamp；2026-11-17 现查华盛顿州 8/14 周六 goingtocamp；2026-11-20 复查华盛顿州 6/26、7/3、7/10、7/24、8/14 周六 goingtocamp；2026-11-21 复查华盛顿州 6/19–8/14 全部周六 goingtocamp 与 Hoh Recreation.gov；同日补查 8/21 周六（16 园）与新园首查（2/9/16/40/41/42/43、桤木湖 3、KOA 12））。2026-11-21 扩围：每日扫描覆盖从 30 个营地扩至 54 个（新增华盛顿州立公园 2/9/16/40/41/42/43、联邦 6/19/22/54/55/56、俄勒冈 15/20/21/35/36/45/47/48/49、Tacoma Power 3、KOA 12；南海滩 13 先到先得与太平洋海岸房车度假村 24 不适配不进扫描）。2026-11-21 删 6 个（19 Little Crater Lake、22 Farewell Bend、35 瓦洛厄湖、45 布拉兹海滩、47 日落湾、49 拉派恩），扫描覆盖 54→48 个。窗口口径二次核实（2026-11-21）：华盛顿州立公园 9 个自然月、联邦 6 个自然月、俄勒冈 6 个自然月滚动，均按自然月到日（旧 270 天/180 天/按月整批口径已纠正）。2026-11-22 复查：华盛顿州 16 园 9 周末、Mazama 7/3–9/25 首查、Kachess 5/22 新放、Hoh 团体位、KOA；Alder Lake 本轮未查。2026-11-23 复查：华盛顿州 16 园 9 周末、Mazama、Kachess 5/23、Hoh 团体位、KOA、Alder Lake 首查；Fort Worden 关闭升级与 Fort Stevens 南环核实。2026-11-24 复查：华盛顿州 16 园 9 周末、Mazama、Kachess 5/21–5/24、Hoh 团体位、KOA、Alder Lake；无新开窗口；Chelan 6/26、7/10 与 Fort Worden 7/3 新订满，Moran 7/10 与 Chelan 8/07 新有位。2026-11-25 复查：华盛顿州 16 园 9 周末、Mazama、Kachess 5/25、Hoh 团体位、KOA；韦纳奇湖 7/3 新有位（北营地 188 号），切兰湖 6/26、7/10、7/24 新有位，汽船岩 7/24 新有位（Bay 151），拉腊比 8/21 新增 12 位；无新开窗口；无新增星标位、无订位。
// 口径：周六去、周日回、住 1 晚；Truck camper（F-150 + 滑入式 camper，约 20 英尺），不筛接驳、能停车即可；ADA 专用位不计。
// 空位会随订退变化，下单前以订位系统实时结果为准。

export type BookingSite = {
  /** 营位号/范围，如 "39、40号"、"Quarry Pond 306号" */
  site: string;
  /** 接驳类型：全接驳 / 水电 / 无接驳 */
  hookup: string;
  /** 垫子/备注，如 "54×14英尺 pull-through"、"倒车难" */
  pad?: string;
  /** 当晚房费（美元，不含 $8 订位费） */
  fee: number;
  /** 位置好坏：star = 站内研究点名推荐；good = 所在分区评分 4–5 分；不填 = 一般或数据待核实 */
  quality?: "star" | "good";
  qualityNote?: string;
  /** 订位状态：booked = 已订（confirmation 为确认号）；held = 先放着等用户看；不填 = 可订 */
  status?: "booked" | "held";
  confirmation?: string;
};

export type WeekendParks = {
  campId: number;
  sites: BookingSite[];
  /** 补充说明，如 "另有多个 Quarry 位" */
  more?: string;
};

export type BookingWeekend = {
  /** 入住日，周六，YYYY-MM-DD */
  arrival: string;
  label: string;
  parks: WeekendParks[];
};

// 2026-11-30 复查：联邦 Recreation.gov（Mazama/Kachess/Hoh/其余联邦园窗口状态）与 KOA 现查；华盛顿州 8/28 全园扫（任务 A）与 7 园 × 9 周末复核 + View more 复核（任务 B）均已完成并全量更新。
// 2026-12-01 复查：华盛顿州失望角/拉腊比 10 周末 + 8/28 订满 11 园 View more 复核（任务 A：10 园实有位、仅失望角真订满）与联邦 Mazama/Kachess/Hoh/KOA（任务 B）；米勒西尔瓦尼亚 200–248 冲突已解决；太平洋海滩仅供电措辞已统核；四组新评价已并入 campgrounds.ts。
// 2026-12-02 复查：韦纳奇湖 6/26、7/3 北营地订满（条目删除、记入 soldOutWeekends），7/17 新出 128 号水电位（$51，已核验；该周末已订 106 号，只记录不自动订），8/14 删 104 号、8/21 删 101/120/194/196 号、8/28 删 176 号，102/115/138/149/188 号在六个已核验日期均显示 Restrictions；拉腊比 43 号 8/28 费率 $37→$31、50/65 号 ADA-only 已逐号核实；Moran Northend 与 Fort Ebey 8/28 费率分档已按 live 修正；Mazama RV 数更新（7/3 59、7/10 80、7/17 81、7/24 73、9/11 73）；Kachess 5/31、6/1 已放出；Hoh 团体位实为单一“Site 2/3”；KOA 8/28 站点级明细已补（15 类、137 位）；失望角 8/21 仍订满；四组新评价已并入 campgrounds.ts。
// 2026-12-03 复查（浏览器任务 B：Recreation.gov + KOA）：Kachess 6/2 已放出（111/113，最新可订 6/2；下一放出 6/3），5/29 83、5/31 109、6/1 111 均不变；Mazama 7/17 总数 81→82、7/24 总数 182→181，7/31 78/193 已核实（12-01 数属实）；Hoh 团体位 6/26 季首日已订补记入 soldOutWeekends、8/7 已订满确认（8/5–7）、9/4 可订（非计划周末，只列不订），标准位仍未放（提示 2026-12-26 再查）；KOA 各周末类型数均与站上一致，6/19 高级位仅剩 2 席、8/14 两处空 pad 已补；8/28 的 137 位总数本轮页面上无法再推导、暂留 12-02 数；Cougar Rock 复查日 12-07 再确认，Ohanapecosh 不走 12-19 窗口（春末/夏初上线），Fairholme/Mora/Colonial Creek 分批结构已确认，Sol Duc 活页确认 Check back on December 24, 2026（#43 关闭）；Middle Fork 55 本轮浏览器查错园（Malheur 10372562，非本站 Snoqualmie 234501），未改。
// 2026-12-04 复查 (浏览器任务 B: Recreation.gov + KOA)：Kachess 6/3 已放出 (108/113，下一放出 6/4)，5/29 83->82、6/1 111->110、6/2 111->110；Mazama 7/3 总数 154->153、7/10 总数 195->194、7/31 78/193->77/192、8/14 RV 66->65、9/18 86/205->87/206；Hoh 团体位 8/14 新被订 (条目已删、记入 soldOutWeekends)；KOA 各周末类型数均与站上一致，8/28 的 137 位总数已重新推导确认；Cougar Rock 仍未放 (12-07 放至 6/07)，Middle Fork 已用正确园 234501 复核，Sol Duc 活页确认 Check back on December 24, 2026 (#43 关闭再确认)，其余联邦园已放至 6/03。
// 2026-12-05 复查 (浏览器任务 B: Recreation.gov + KOA)：Kachess 6/4 周五已放出 (107/113 位；001、020、172、167、169 已订)，5/29 82->81、6/3 108 不变，6/5 周六今晚 23:00 北京时间放；Mazama 7/3 总数 153->151、7/17 RV 82->81 总数 195->194、8/14 RV 65->66、8/21 总数 209->208；Hoh 团体位不变，标准位仍未放；Trillium/Coho/Fairholme/Mora/Kalaloch/Colonial Creek/Middle Fork 6/4 周五均已放出，6/5 周六今晚放；Cougar Rock 仍未放 (12-07 再查)，Sol Duc 12-24，Ohanapecosh 春末夏初；KOA 各周末类型数与站上一致，仅 6/26 Pull Thru 50/30A 300区低余量标记消失。
// 2026-12-05 复查 (浏览器任务 A: goingtocamp + Tacoma Power，16 园 + 桤木湖 9/4 首查 + 6/19–8/28 复核 + 针对性复查)：9/4 新开（15 园 532 位、含 8 个 ADA-only 位；失望角与凯西堡订满）；6/19 骗子桥新出 Lower B 218 号；莫兰 7/17、汽船岩 7/24 新订满；桤木湖 6/19、7/3、7/17 本就无订满标记（站上一直有条目）；韦纳奇湖 7/3、7/10 各新出 102、149 号（7/3 无水电位，7/10 水电仅 178 号），南营地 229/230/248 号实为米勒西尔瓦尼亚号、南营地 RV 0 位；格雷兰 6/19 仅 109 号 ADA-only（仍按订满）；9/11、9/18、9/25 搜索显示有位、窗口未开（待放号后现查，不直接当可订）；沃登堡 6/19、汇流 6/26、弗拉格勒堡 6/26、莫兰 7/24、汽船岩 7/3 环路显示有位（位号未逐号核对、可能仅 ADA 位），订满标记暂保留、下轮逐号核对；韦纳奇湖 9/4 北营地 101 号水电已核（⭐，非计划周末、只列不订）。
// 2026-12-04 复查 (浏览器任务 A: goingtocamp + Tacoma Power，16 园全量重抓 + 米勒西尔瓦尼亚补查)：韦纳奇湖 6/19 188/197、6/26 188 号已订，南营地 4 周末行已删 (RV/20ft 搜 0 位、帐篷位不可订 RV)；桤木湖 6/26、7/10、7/24、8/7、8/14、8/21 全量更新 (此前为 11-30 旧数)，8/28 加回 318/321 号；米勒西尔瓦尼亚 5 个周末新有位、8/28 18->15；失望角 8/7、汽船岩 7/10 新订满 (12-03 取消位已被订走)；计划周末新水电位 0、无新星；9/4 未查 (窗口 12-04 07:00 PT 开，下轮查)。
// 2026-12-03 复查（浏览器任务 A：goingtocamp + Tacoma Power，16 园全量重抓）：韦纳奇湖 6/26、7/3 非订满（115、188 号有位），102/149 ADA-only 已剔、115/138/188 已加回，南营地 4 周末行已删；桤木湖 6/19、7/3、7/17 均非订满（57/32/26 位）；失望角 8/7、汽船岩 7/10、林肯岩 6/19 取消后放出；拉腊比重编号 T 位全量更新、7/10 真订满；切兰湖 6/26、7/10、8/14、8/21 与沃登堡 6/19、凯西堡 7/17 新订满；计划周末新水电位 0、无新 ⭐；米勒西尔瓦尼亚本轮未覆盖。
// 2026-12-06 复查 (浏览器任务 A: goingtocamp + Tacoma Power，16 园 + 桤木湖 9/4 复核 + 6/19–8/28 复核 + 针对性复查；浏览器任务 B: Recreation.gov + KOA)：9/4 全枚举 500 位（A 报告口径、含 15 个 ADA-only 位；12-05 为 532 位），站上非 ADA 位 524→485 位；莫兰 7/17 Mountain Lake 136、汽船岩 7/24 Bay 151、切兰湖 7/31 Trailer 30 退订回补（前两园条目已加并移出 soldOutWeekends，7/31 替补周末无条目）；沃登堡 6/19、汇流 6/26、弗拉格勒堡 6/26、莫兰 7/24、汽船岩 7/3 逐号核对各仅剩 1 个 ADA-only 位、订满保留；6/26 九园环路筛查“订满”与 12-05 及站上条目矛盾、疑为本轮单日筛查误差，条目未删、下轮针对性复核；韦纳奇湖 102、149 号 ADA-only 已从 7/3、7/10、9/4 剔除，9/4 水电子集已核 10 位、行已按接驳分拆；汽船岩 9/4 另剔 ADA 位 303、110、323，汇流 9/4 剔 55 号；联邦/KOA 6/5 周六首查（Kachess 104/113、Trillium 36、Coho 40、Fairholme 17、Mora 44、Kalaloch 54、Colonial Creek South 26、Middle Fork 34）；KOA 新增 9/11=16、9/18=16、9/25=16；Mazama 7/24 总数 181→179；Hoh 团体位 7/17、7/24、9/4 本轮报 Reserved、与前三轮矛盾，本轮未改条目、下轮按到达日网格复核；Cougar Rock 仍未放（12-07 再查）、Sol Duc 12-24、Ohanapecosh 春末夏初；9/11 加购车探针证实搜索有位仅为放号前投影、须等 12-11 23:00 GMT+8；计划周末新水电位 0、无新星、无订位。
// 2026-12-07 复查 (浏览器任务 A: goingtocamp + Tacoma Power，16 园 + 桤木湖 9/4 复核 + 6/19–8/28 复核；浏览器任务 B: Recreation.gov + KOA)：9/4 全枚举 443 位（A 报告口径；站上非 ADA 位 485–445 位，另 Elk Plain 318、321 号 ADA-accessible 保留）；太平洋海滩 8/7、8/14，米勒 7/10、8/7，弗拉格勒堡 7/17，林肯岩 7/24、8/7，格雷兰 8/7 退订回补（太平洋海滩 8/7 条目已加并移出 soldOutWeekends）；沃登堡 9/4、格雷兰 6/26 条目已删并记入 soldOutWeekends；6/26 计划目标 Deception Pass Quarry Pond 302 号仍未出现（待用户定）；韦纳奇湖水电子集 8/28 196 号、9/4 139 号已订，本轮计划周末新水电位 0、无新星、无订位；联邦/KOA 6/5 复查（Kachess 101、Trillium 34、Coho 39、Fairholme 13、Mora 40、Kalaloch 49、Colonial Creek South 23、Middle Fork 33）；Hoh 团体位 7/17、7/24、9/4 到达日网格确认 Reserved（7/17、7/24 条目已删并记入 soldOutWeekends）；Cougar Rock 今晚 23:00 GMT+8 放至 6/07、旺季 6/22–9/13；Kachess 6/7 今晚 23:00 GMT+8 放；Mazama 总数各减 1–2 位；9/11 窗口 12-11 开。
// 2026-12-08 复查 (浏览器任务 A: goingtocamp + Tacoma Power，16 园 + 桤木湖 9/4 复核 + 6/19–8/28 复核；浏览器任务 B: Recreation.gov + KOA)：9/4 全枚举 430 位（A 报告口径；站上非 ADA 位 445–432 位，另 Elk Plain 318、321 号 ADA-accessible 保留）；太平洋海滩 8/7 已订满（条目已删并记入 soldOutWeekends）；格雷兰 8/7、汇流 8/7、弗拉格勒堡 9/4、桤木湖 8/14 退订回补；桤木湖 Elk Plain 318、321 号确认为环内唯二 ADA 位；韦纳奇湖水电子集与站上一致，本轮计划周末新水电位 0、无新星、无订位；133、178 号电网冲突：12-08 过滤返回 35 位集排除，本轮未动星行、下轮专验；联邦/KOA 6/5 复查（Kachess 101、Trillium 34、Coho 39、Fairholme 13、Mora 40、Kalaloch 49、Colonial Creek South 23、Middle Fork 33）；Hoh 团体位 7/31 新订满，9/4 补记 soldOutWeekends（纠正 12-07 漏记）；Cougar Rock 今晚 23:00 GMT+8 放至 6/08、Peak 首日 6/22 仍未放；Kachess 6/8 今晚 23:00 GMT+8 放；Mazama 总数各增 0–2 位；贝弗利海滩新评价 1 条已加入详情；底特湖深放水 12-01 已开工，1,425 英尺目标约 12-08 晚至 12-09 到达；9/11 窗口 12-11 开。
// 2026-12-09 复查 (浏览器任务 A: goingtocamp + Tacoma Power，16 园 + 桤木湖 9/4 复核 + 6/19–8/28 复核；浏览器任务 B: Recreation.gov + KOA)：9/4 全枚举 410 位（A 报告口径；站上 412 位，含 Elk Plain 318、321 号 ADA-accessible 保留）；米勒 7/17、莫兰 7/10 新订满（条目已删并记入 soldOutWeekends）；沃登堡 6/26、失望角 8/7、莫兰 7/24、汽船岩 7/10、7/17 退订回补（条目已加并移出 soldOutWeekends）；韦纳奇湖 133、178 号确认为水电位（站上早已标星），本轮计划周末新水电位 0、无新星、无订位；联邦/KOA 6/5 复查（Kachess 96、Trillium 28、Coho 39、Fairholme 12、Mora 39、Kalaloch 44、Colonial Creek South 18、Middle Fork 33）；Kachess 6/8 已放、103 位；Cougar Rock 6/8 为先到先得、6/22 改 7 天提前放（2027-06-15 22:00 GMT+8 查，Loop A 2027-05-27）；Hoh 团体位无变化、标准位仍未放（2026-12-26 再查）；Mazama 总数 7/3 150、7/31 191、8/7 201；新评价 4 条已加入详情（格雷兰、弗拉格勒堡、史蒂文斯堡、汽船岩）；底特湖水位 12-08 13:00 1,427.23 英尺，1,425 目标预计 12-09 到达；9/11 窗口 12-11 开。
// 2026-12-10 复查（浏览器任务 A：goingtocamp + Tacoma Power，16 园 + 桤木湖；14 格下午复核无再动；浏览器任务 B：Recreation.gov + KOA）：9/4 全枚举 400 位（A 报告口径；站上 403 位，含切兰湖 Trailer 25 号 + Elk Plain 318、321 号 ADA-accessible 保留）；林肯岩 6/19、失望角 8/7 新订满（条目已删并记入 soldOutWeekends）；Deception Pass 6/19 Lower B 152、153 号退订回补；Quarry Pond 302 号首次出现于 8/7、8/21、8/28、9/4 及替补 7/31（只列不订）；切兰湖 West Loop 0 位为口径差、Trailer Loop 仍有位（8/28 17/18/35、9/4 25），不记订满；韦纳奇湖本轮计划周末新水电位 0、无新星、无订位；联邦/KOA 6/5 复查（Kachess 95、Trillium 29、Coho 39、Fairholme 12、Mora 38、Kalaloch 39、Colonial Creek South 16、Middle Fork 33）；Kachess 6/9 已新放出 97 位；Cougar Rock 7 天档口径冲突（今日 2027-05-21 vs 12-09 节点 2027-06-15/05-27），06-15/05-27 节点保留待复核；Hoh 标准位仍未放（2026-12-26 再查）；Mazama 总数 7/3 147、7/10 190、7/17 192、7/24 177、7/31 189、8/7 199、8/14 180、8/21 205、8/28 202、9/4 192、9/11 184、9/18 204、9/25 211；新评价 2 条已加入详情（南海滩 Kimberly W.、KOA 韩文评价）；底特律湖水位 12-09 16:00 1,426.90 英尺；9/11 窗口 12-11 开。
// 2026-12-11 复查（浏览器任务 A：goingtocamp + Tacoma Power，16 园 + 桤木湖；浏览器任务 B：Recreation.gov + KOA；太平洋海滩剩余 9 周六站内逐号复核）：9/11 窗口未开（12-11 23:00 CST 才开，数字仅搜索显示、待结算页验证）；WA 32 格变化、净 −30 位（退订回补 11、订满 2：汽船岩 6/19、莫兰 8/14；含切兰湖 +4 后全站 2,098→2,072 位）；切兰湖 Trailer 17 号 4 格新出、失望角 8/14 Loop B 112 号回补；太平洋海滩初读环路误读已纠正、全 11 周末逐号复核与 12-10 基线完全一致、数据不动；韦纳奇湖本轮计划周末新水电位 0、无新星、无订位；联邦 6/5 复查（Kachess 94、Trillium 26、Coho 39、Fairholme 10、Mora 38、Kalaloch 38、Colonial Creek South 15、Middle Fork 33）；Kachess 6/10 新放出 96 位；Cougar Rock 三档窗口冲突已解（均指向 5/28 FCFS 季起点）；Mazama 总数 7/3 149、7/10 192、7/17 194、7/24 179、8/7 201、8/14 182、8/21 207、8/28 204（齐涨 +2、疑两站点状态翻转）；KOA 15 周六全无变化；新评价 4 项已加入详情（KOA Dec 7 ×3、Cultus Maple Bay 公告、Grayland Ian L. 重回列表、底特律湖水位 1,427.34 英尺）；9/11 窗口 12-11 23:00 CST 开、首查 12-12。
// 2026-12-12 复查（浏览器任务 A：goingtocamp + Tacoma Power，16 园 + 桀木湖；浏览器任务 B：Recreation.gov + KOA）：9/11 窗口已开（两系统结算页验证可订）、首查 16 园入站（验子桥 199、韦纳奇湖 70 含水电 19 标星、切兰湖 Trailer 30、失望角 12、汽船岩 53；尼勒登 0 位订满）；切兰湖 Trailer 17 号 7/17、7/24、8/14 又被订（条目删除、记回 soldOutWeekends）、韦纳奇湖 7/3 订满、7/10 178 水电位被订；太平洋海滩/伊贝堡 +1 系 ADA-only 位（PB A 1、Ebey 7）、数据不动；韦纳奇湖水电位全筛选复核与站上标星一致（8/28 120 号未出现、总数不变，下轮逐号核对）、本轮计划周末新水电位 0、无新星、无订位；联邦 6/5 复查（Kachess 94、Trillium 26、Coho 39、Fairholme 4、Mora 38、Kalaloch 38、Colonial Creek South 13、Middle Fork 33）；Kachess 6/11 新放出 65 位、Colonial Creek 6/11 新放 46 位、Middle Fork 6/11 已放 33 位；Mazama 总数 7/24 176、9/4 193、9/11 185（昨日齐涨 +2 未延续、净 −8）；KOA 6/26 类型数 14→13（哪类消失未逐类核对）；新评价 KOA Dec 8 ×2 已加入详情，底特律湖水位 1,427.76 英尺、Stayton 浊度 5.34 NTU 创 41 天新高；9/18 窗口 12-18 开。
// 2026-12-13 复查（浏览器任务 A：goingtocamp + Tacoma Power，16 园 + 桤木湖；浏览器任务 B：Recreation.gov + KOA）：新订满 4 格（切兰湖 8/7、格雷兰 7/10、林肯岩 6/26、汽船岩 7/10，条目删除、记入 soldOutWeekends）；退订回补（米勒西尔瓦尼亚 8/14 的 213 号、太平洋海滩 8/7 的 A 14 号、失望角 8/7 六位、弗拉格勒堡 8/7 的 Lower 75 号、莫兰 8/7 的 Midway 38 号、汽船岩 7/17 增至 7 位）；太平洋海滩/伊贝堡 ADA-only 位按站口径排除（太平洋 6/19 站口径 4 位、9/11 站口径 26 位）；韦纳奇湖 8/28 的 120 号逐号核对确认不可订、去掉标星（水电 25、总数 76），9/11 水电 18 位 + 无接驳 50 位逐号入站，米勒西尔瓦尼亚 9/11 逐号 34 位、拉腊比 9/11 逐号 34 位；本轮计划周末新水电位 0、无新星、无订位；联邦滚动新放 6/12（Kachess 61、Colonial Creek South 32、Middle Fork 33），Mazama 总数 7/3 150、7/24 179、9/25 212；KOA 6/26 逐类核对 13 类（消失的是 Back In 50/30A 400环，价格已更新），其余周六类型数与站上一致；新评价汇流 Sarah S. Dec 12 已加入详情，底特律湖水位 1,427.54 英尺三连升后首跌，Manning trail report 更新为 Dec 11 版，格雷兰 Ian L. 评价连续三轮在榜、恢复入站；9/18 窗口 12-18 开。
// 2026-12-14 复查（浏览器任务 A：goingtocamp + Tacoma Power，16 园 + 桤木湖，含 8 格抽查补核；浏览器任务 B：Recreation.gov + KOA）：新订满 4 格（米勒西尔瓦尼亚 8/14、弗拉格勒堡 6/19 与 7/24、莫兰 7/17，条目删除、记入 soldOutWeekends）；退订回补（骗子桥 7/24 Forest 61 与 8/7 Lower A 86/87、太平洋海滩 6/19 A 15/16、沃登堡 9/4 Upper Forest 64、格雷兰 Left Beach 88、弗拉格勒堡 8/7 Lower 95/107、林肯岩 6/26 Loop C 92 与 7/10 Loop C 70/79/85/87、汽船岩 8/14 Dune 313）；骗子桥 9/11 逐号清单经抽查补核以今日现查为准（现 194 位，12-13 清单作废）；弗拉格勒堡 9/11 Lower 95 于补核期间实时被订（现 21 位）；韦纳奇湖 8/28 水电 128、9/4 水电 156/189 已订（9/4 水电现 101/120/150/194），计划周末新水电位 0、无新星、无订位；联邦滚动新放 6/13（Kachess 98、Colonial Creek South 38、Middle Fork 34 等），Mazama 总数多周六 −1 至 −4，Hoh 团体位 7/26 新订；KOA 6/26 仍 13 类（Back In 50/30A 回补、Pull Thru 50/30A 消失，价格 $96–174），其余周六类型数不变；新评价 KOA 官站 Dec 10 已加入详情，底特律湖水位 1,426.83 英尺二连跌，Olympic NPS 风暴关闭（Dec 10）补记 Kalaloch/Mora/Hoh 详情；9/18 窗口 12-18 开。
// 2026-12-15 复查（浏览器任务 A：goingtocamp + Tacoma Power，16 园 + 桤木湖，含两轮抽查补核；浏览器任务 B：Recreation.gov + KOA，Mazama 13 周六逐位直数）：退订回补（弗拉格勒堡 6/19 Lower 65、7/10 Lower 81、7/17 Upper 43、7/24 Lower 95、8/7 Lower 78/81、8/21 Lower 103，米勒 8/14 的 232，莫兰 8/14 Midway 31，失望角 8/7 Loop C 四位，格雷兰 8/14 Left Beach 92/98，林肯岩 7/24 Loop B 32 与 8/14 Loop A 2，拉腊比 8/21 的 49，汽船岩 Cove 66/76）；弗拉格勒堡 Lower 84、汽船岩 Dune 110 抽查确认均为 ADA-only（A 初报可订作废，站上口径不变）；骗子桥 9/4 现 54 位、9/11 抽查计数 193 位（站上清单 194、Lower B 差 1 位待下轮逐号）；韦纳奇湖 9/11 水电 182 已订，计划周末新水电位 0、无新星、无订位；联邦滚动新放 6/14（Kachess 96、Colonial Creek South 42、Middle Fork 35 等），Mazama 总数直数更正（7/31 191、8/7 201 等），Hoh 团体位不变；KOA 15 周六类型数不变；新评价 0 条；Cultus Lake Delta Grove Dec 14 风暴关闭公告、莫兰石塔已重开（Dec 09 版）、汽船岩船坡道车道关闭补记入详情，底特律湖水位 1,426.71 英尺基本持平；9/18 窗口 12-18 开。
// 2026-12-16 复查（浏览器任务 A：goingtocamp + Tacoma Power，16 园 + 桤木湖，含抽查补核 10:10–10:16 CST；浏览器任务 B：Recreation.gov + KOA，Mazama 7/3 分环补核）：格雷兰 7/10 Right Beach 四位确认可订（条目加回）、汽船岩 8/14 Dune 326 与 8/21 Sage 13/Bay 153 退订回补、林肯岩 9/4 的 27 号与莫兰 9/4 的 39/57 回补、骗子桥 9/11 Lower B 182 回补；莫兰 8/14 订满（条目删、记 soldOutWeekends）；骗子桥 9/11 定版 192 位（昨日差 1 结案）、9/4 Lower A 清单更正，8/28 Forest 与汽船岩三格清单抽查后以站上为准（今日初报号作废）；韦纳奇湖 8/28 水电 113、116 已订（现 22 位），计划周末新水电位 0、无新星、无订位；联邦滚动新放 6/15（Kachess 94、Colonial Creek South 40、Middle Fork 35 等），Mazama 7/3 定版 146、7/31 190、8/7 200，Hoh 团体位不变，Cougar Rock Advance 口径待核；KOA 15 周六不变；新评价 0 条；失望角 North Jetty 关闭起始日更正 2027-02-01、Cultus Delta Grove 单晚关闭撤销、Olympic 风暴关闭部分解除（Hoh/Kalaloch 重开、Mora 仍关），底特律湖水位 1,426.86 英尺回升；9/18 窗口 12-18 开。
// 2026-12-17 复查（浏览器任务 A：goingtocamp + Tacoma Power，16 园 + 桤木湖；浏览器任务 B：Recreation.gov + KOA）：骗子桥 6/19 与沃登堡 9/4 订满（条目删、记 soldOutWeekends），莫兰 7/17 Mountain Lake 136、失望角 9/11 的 149/168、林肯岩 8/14 的 25、汽船岩 8/14 Sage 312 退订回补；格雷兰 9/11 逐号定版 59 位（昨日差 1 结案）、8/28 现 26 位，汽船岩 9/4 现 44 位；韦纳奇湖 8/28 水电 152、9/11 水电 118 已订（8/28 总数 72/清单 71 差 1 仍未解），计划周末新水电位 0、无新星、无订位；联邦滚动新放 6/16（Kachess 92、Kalaloch 39、Colonial Creek South 37 等），Mazama 7/3 143、7/10 187、9/11 184，Cougar Rock Advance 口径核清（6 个月档放至 2027-06-17、Peak 6/22–9/13），Hoh 团体位不变；KOA 15 周六不变；新评价 0 条；Detroit 很可能 12-18 提前回蓄（媒体预告）、水位 1,426.43 英尺记录新低，Golden Ears 北段 Jan 11–Feb 8 车辆关闭、林肯岩 12-22 计划停电、拉腊比 Cleator Road 关闭、Mora Road 已恢复通行；9/18 窗口 12-18 开。
// 2026-12-18 复查（浏览器 A 首轮失败后拆 4 组并行 + 2 格补核；浏览器 B；步骤 8 三路）：莫兰 7/10 Southend 10、格雷兰 7/17 Sites 41、林肯岩 6/19 Loop C 62 退订回补，莫兰 7/17、伊贝堡 7/3、汽船岩 6/26 订满（条目删、记 soldOutWeekends），格雷兰 9/11 现 68 位；韦纳奇湖水电 7/17 的 109、8/28 的 124、9/4 的 194 已订（8/28 差 1 结案），计划周末新水电位 0、无新星、无订位；联邦滚动新放 6/17（Kachess 71、Kalaloch 37、Colonial Creek South 12 等），Mazama 多周六各 −1/−2，Cougar Rock Advance 放至 2027-06-18，Hoh 团体位不变；KOA 15 周六不变；新评价 4 条（Cultus Lake 小红书、Champoeg TheDyrt、KOA 官站 Dec 14 两条）；Detroit 回蓄预告实测未兑现、水位 1,425.35 英尺记录低点，拉腊比 Dec 31 越野跑拥堵公告；WA 9/18 窗口 12-18 23:00 CST 开、联邦/俄勒冈 6/19 窗口 12-19 开。
// 2026-12-19 复查（浏览器 A 四组 + B 联邦/KOA/俄勒冈探窗；步骤 8 三路）：WA 9/18 窗口已开、16 园首查入站（骗子桥 226、韦纳奇湖 77 含水电 25、汽船岩 77、失望角 44 等，拉腊比季外待结算验证）；新⭐ 韦纳奇湖 7/24 水电 103 号新出、自动订失败（Reserve 报错后变 Unavailable、疑被抢，重试仍不可订、未付款）；退订回补沃登堡 7/10 与 7/17、格雷兰 8/21 与 8/28/9/11、汽船岩 7/10 与 8/21、Hoh 团体位 7/24（可订日期扩大）；格雷兰 7/17 订满；联邦滚动新放 6/18（Kachess 64、Kalaloch 16、Colonial Creek South 2、Fairholme 0 等），Mazama/KOA 不变，俄勒冈 6/19 未开（美西 12-19 06:00 后开、下轮首查），Cougar Rock Advance 放至 2027-06-19；新评价 1 条（Astoria KOA 小红书攻略帖）；Detroit 水位转升 1,425.84 英尺回蓄兑现、Corps 26-039 更正昨日漏检，Manning trail report 更新 Dec 18 版。
// 2026-12-20 复查（浏览器 A 四组 + B 联邦/KOA/俄勒冈；步骤 8 三路）：联邦/俄勒冈 6/19 窗口首查（Kachess 61、Trillium 13、Coho 30、Fairholme 2→续查 1、Mora 32、Kalaloch 9、Colonial Creek South 1、Middle Fork 23；俄勒冈 12 园 ALL/非 ADA 计数入 checkNote，Cape Lookout 关闭 0 位；Coho 放号规则核实为单人位 6 个月滚动），6/7–6/18 逐日变化概括入 checkNote；WA 已开周末复核：韦纳奇湖 7/24 现 32/30、水电 103 仍不可订，8/7 水电 154 新出（非计划只列），9/4 水电 120 已订；沃登堡 7/10 Beach 48 与 7/17 Beach 27 已订、9/18 现 5/3，格雷兰 8/21 的 93 已订、9/18 现 60/56，拉腊比 7/24 现 15/14，汽船岩 8/21 Cove 68 回补，凯西 9/18 的 35 已订，弗拉格勒 9/18 现 29/28 与林肯岩 9/18 现 73/72 未给清单、清单暂留；Mazama 总数 7/3 142、8/7 199、8/21 207、8/28 203 等更新，KOA 8/14 类型数 12→11 待逐类；Hoh 团体位新增 8/17–18，Cougar Rock Advance 放至 2027-06-19；新评价 2 条（Astoria KOA 官站 Dec 16 + Google 区 Dec 17）；Mora Road 滑坡关闭、Cultus 煮沸水核清已解除、Detroit 水位 1,430.57 英尺回蓄加速。
// 2026-12-21 复查（浏览器 A 四组 + B 联邦/KOA/俄勒冈；步骤 8 三路）：无新开窗口（WA 9/25 窗口 12-25 开，联邦/俄勒冈 6/26 窗口 12-26 开）；联邦/俄勒冈 6/19 复核普遍减少（Middle Fork 16、Kalaloch 5、Kachess 57；Beverly Beach ALL 110、Honeyman 294），6/20 首查计数入 checkNote；WA 复核：新订满 4 格（汇流 6/19 仅 ADA、弗拉格勒 7/17、莫兰 7/10、林肯岩 6/19，条目删、记 soldOutWeekends），沃登堡 7/10/7/17/8/21 Upper 退订回补，韦纳奇湖 7/24 现 29/27、103 仍不可订，9/18 水电 139 已订；骗子桥/格雷兰/弗拉格勒/林肯岩/汽船岩 9/11、9/18 完整清单逐号定版；Mazama 总数 7/10 183、8/7 200、8/21 208、8/28 204 等更新；Hoh 团体位 8/28 已不可订（条目删、记 soldOutWeekends），标准位 12-26 不变；Cougar Rock Advance 边界至 2027-06-21；KOA 15 周六不变、8/14 逐类定版 11 类（Back In 50/30A 400环消失）；新评价 0 条；Mora 营地已重开（Mora Road 滑坡关闭维持）、Detroit 水位 1,439.15 英尺回蓄再加速。
// 2026-12-22 复查（浏览器 A 四组 + B 联邦/KOA/俄勒冈 + 抽查补核；步骤 8 三路）：无新开窗口（Sol Duc 12-24、WA 9/25 窗口 12-25 开，联邦/俄勒冈 6/26 窗口 12-26 开）；联邦/俄勒冈 6/19、6/20 复核普遍减少，6/21 首查计数入 checkNote（Fort Stevens/Beverly Beach/Harris Beach 6/21 仅 Yurt/Cabin/Group 类）；WA 复核：格雷兰 7/10 新订满（条目删、记 soldOutWeekends），汇流 6/19 的 40 号退订回补（条目加回），骗子桥 8/21 回补、9/4 清单定版，韦纳奇湖 8/14 水电 141 已订、9/18 清单定版水电 20 位、7/24 的 103 仍不可订，拉腊比/汽船岩/林肯岩多格清单定版；抽查补核确认汇流/格雷兰/林肯岩今日清单为准（12-21 报告清单有误、站上多格本就一致）；Mazama 总数各 −1 至 −3；Hoh 团体位 7/24、8/21 不可订（条目删、记 soldOutWeekends），标准位 12-26 不变；Cougar Rock Not Reservable 至 2027-06-24、NYR 自 6/25；KOA 15 周六不变；新评价 1 条（Astoria KOA 官站 Dec 18）；Millersylvania 全园关闭、Lake Wenatchee Sno-Park 季开始、Hoh Campground 行恢复开放、Detroit 水位 1,444.82 英尺、Stayton 12-20 冲 10.1 NTU。
// 2026-12-23 复查（浏览器 A 四组 + B 联邦/KOA/俄勒冈续查三路；步骤 8 三路）：无新开窗口（Sol Duc 12-24、WA 9/25 窗口 12-25 开，联邦/俄勒冈 6/26 窗口 12-26 开）；联邦/俄勒冈 6/19–6/21 复核、6/22 首查计数入 checkNote（Fort Stevens/Harris Beach/Beverly Beach 6/21 标准位已放出）；WA 复核：伊贝 6/19 非 ADA 新订满（条目删、记 soldOutWeekends），Fairholme 6/19 现 0，骗子桥/太平洋海滩/弗拉格勒/汽船岩/林肯岩多格清单按今日逐号改，韦纳奇湖 8/28 水电 104、144 已订现 18 位、7/24 的 103 仍不可订；Mazama 总数 7/3 137、7/17 190、7/31 188、8/14 180、9/11 179；Hoh 团体位全表不变，标准位 12-26 不变；KOA 15 周六不变；新评价 2 条（Astoria KOA 官站 Dec 19×2）；Millersylvania 全园关闭未撤销，Detroit 水位 1,448.27 英尺距 1,450 差 1.73，Cultus 煮沸水口径冲突待裁决。
// 2026-12-24 复查（浏览器 A 四组 + B1 联邦/KOA + B2 俄勒冈；步骤 8 三路）：无新开窗口（Sol Duc 太平洋 12/24 07:00＝北京时间 12/24 23:00 放至 6/24，今晨未到；WA 9/25、联邦/俄勒冈 6/26 窗口随后）；联邦/俄勒冈 6/19–6/22 复核、6/23 首查计数入 checkNote；WA 复核：弗拉格勒 6/26 订满，Fairholme 6/19 回补 1 位移出 soldOut，骗子桥/弗拉格勒/汽船岩多格清单按今日逐号改，韦纳奇湖 8/7 水电 154 已订、7/24 的 103 仍不可订、计划周末新水电位 0；Mazama 总数多格 +1（8/7 199、8/21 208、8/28 204）；Hoh 团体位各周六全 Reserved、标准位 12-26 不变；KOA 6/26 类型 13→12、7/3 仍 1 类 $103 仅剩 1 席；新评价 0 条、新博客 3 篇（非评价）；Cape Lookout OR notice 26640 新增，Detroit 水位 1,449.92 英尺距 1,450 差 0.08、Corps 宣布回到约 1,450，Cultus 煮沸水条未再出现待裁决。
// 2026-12-25 复查（浏览器 A 四组+A1 拆分续查 + B1 联邦/KOA + B2 俄勒冈 + 拉腊比抽查；步骤 8 三路）：Sol Duc 窗口已开首查 6/19–6/24（77/83/80/80/81/75）；WA 9/25 窗口太平洋 12/25 07:00＝北京时间 12/25 23:00 开、联邦/俄勒冈 6/26 窗口 12/26 开，今晨均未到；联邦/俄勒冈 6/19–6/23 复核、6/24 首查计数入 checkNote；WA 复核：骗子桥 9/11、9/18 与汽船岩 9/18 完整清单逐号定版，韦纳奇湖 7/17 水电 196、9/11 水电 196 已订、8/7 水电 154 回补（非计划只列）、7/24 的 103 仍不可订、计划周末新水电位 0，拉腊比 8/7 的 77 已订（抽查定版）；Mazama 总数 13 周六各 −1/−2（列表分页法复核，初报子集口径作废）；Hoh 团体位全 Reserved、标准位 12-26 不变；KOA 15 周六不变、7/3 仍 1 类 $103 仅剩 1 席；新评价 0 条、新指南 rv-guy Dec 24 四篇（非评价）；Detroit 水位 1,450.18 英尺回正常冬位。
// 2026-12-26 复查（浏览器 A 四组+拆分续查/复核 + B1 联邦/KOA + B2 俄勒冈 + Mazama 续查；步骤 8 三路）：WA 9/25 窗口实为太平洋 12/26 07:00＝北京时间 12/26 23:00 开（页面原文），今晨为开窗前库存、明日首查入站，UPCOMING 开放日已改 12-26；联邦/俄勒冈 6/19–6/24 复核、6/25 首查计数入 checkNote，6/26 窗口今晚开；WA 复核：骗子桥 8/14–9/11、汇流 8/21/8/28、汽船岩 9/11、林肯岩 8/14 清单逐号定版，莫兰 7/17 Mountain 136 回补、汽船岩 7/10 新订满，韦纳奇湖 7/24 的 103 仍不可订、计划周末新水电位 0；Mazama 总数 7/10 179、8/21 205、8/28 201 等更新；Hoh 团体位全 Reserved、标准位 Dec 26 提示不变；KOA 15 周六不变、7/3 仍 1 类 $103 仅剩 1 席；新评价 0 条、新博客 Cove Palisades Dec 25 步道文（非评价）；Detroit 水位 1,451.19 英尺续升；林肯岩停电条已下线、拉腊比 Cleator Dec 28–30 全关施工确认。
// 2026-12-27 复查（浏览器 A 四组 + B1 联邦/KOA + B2 俄勒冈串行续查；步骤 8 三路）：WA 9/25 窗口已开、16 园首查入站（骗子桥 233/227、韦纳奇湖 79/77 水电 25、汽船岩 139/130、失望角 84/83、格雷兰 85/81 等），UPCOMING 清空；联邦/俄勒冈 6/26 首查（Hoh 标准位仅 Site 1 accessible、团体位全 Reserved；Kalaloch A 环 9、Mora 39、Fairholme 0；俄勒冈并发会话污染大面积失败后单组串行全查成），6/19–6/25 复核普遍减少；WA 复核：韦纳奇湖 6/19 水电 150 已订走、7/24 的 103 仍不可订、计划周末新水电位 0，沃登堡 9/4 Upper 64 回补、格雷兰 6/26 Sites 18 回补（移出 soldOut），莫兰 6/19 Northend 96/6/26 Midway 53 已订，汽船岩 7/17 Bay 163 回补；Mazama 总数 7/3 135、7/10 175、7/17 186、8/14 179 等更新；KOA 15 周六不变、7/3 仍 1 类仅剩 1 席；新评价小红书 Golden Ears 阴雨徒步帖 1 条入详情，网页/官方 0 条，TheDyrt 无新增；Detroit 水位 1,450.85 英尺回落，Millersylvania 全园关闭延期至 Dec 27。
// 2026-12-28 复查（浏览器 A1–A4c + Alder + B1 联邦/KOA + B2 俄勒冈；步骤 8 三路）：WA/Alder 15 周六全复核，骗子桥/米勒逐号定版，其余园计数微变格第二遍逐号清单已对齐入站、more 占位已清（骗子桥 9/11、9/18 仍清单暂留）；新订满：米勒 7/10、沃登堡 7/17 与 9/4（Upper 64 转 ADA-only）删格记 soldOut，米勒 6/19 补记 soldOut；回补：伊贝堡 6/19 现 3 位、7/3 现 1 位（位号待补、移出 soldOut）；韦纳奇湖 7/24 的 103 仍不可订、7/17 的 139 既有、8/28 水电 18、9/11 水电 13、计划周末新水电位 0，无新 ⭐、无订位；联邦 6/19–6/26 复核（Hoh 标准 6/26 现 0、Site 1 已订，团体全 Reserved，Cougar 0，Ohana 仍 check back soon，Mazama 总数不变 135,175,186,174,187,197,179,205,201,192,178,205,211）；俄勒冈 6/19–6/26 复核；KOA 类型数不变、7/3 仍 1 类 1 席 $103；新评价小红书 Lake Wenatchee 白色圣诞帖 1 条入详情，网页/官方 0 条，TheDyrt 无新增；Detroit 水位 1,450.84 英尺，Millersylvania 关闭 Ends Dec 27 到期未见延期（未确认）。
// 2026-12-29 复查（浏览器 A1–A4c + Alder + B1 联邦/KOA + B2 俄勒冈；步骤 8 三路）：WA 16 园 + Alder（6/19–8/28）15 周六逐号清单全对齐入站；联邦/俄勒冈 6/19–6/27 复核（含 6/27 新放首查）；Mazama 总数更新 131,171,185,172,187,197,177,205,201,192,176,203,211，KOA 类型数不变；新订满：伊贝堡 6/19、7/3（仅 ADA 7 号）与沃登堡 8/21 删格记 soldOut；回补：沃登堡 7/17 Upper 58、失望角 8/21 C161/165 加格移出 soldOut；韦纳奇湖 7/24 的 103 仍不可订、7/17 水电仅 139（既有）、9/25 水电 25（昨日 34 作废），计划周末新水电位 0，无新 ⭐、无订位；Hoh 团体位全 Reserved、标准位 0；新评价 3 条（小红书 Trillium Lake 杰宝大王 12-28、TheDyrt Fort Stevens Ian L. Dec 28、Nehalem Bay Ursula H. Dec 28）入详情；Detroit 水位 1,450.04 英尺（12-28 12:45 PST）；Millersylvania 全园关闭横幅消失、仅洗手间关闭（官方未确认并列）。
// 2026-12-30 复查（浏览器 A1–A4c + Alder + B1 联邦/KOA + B2 俄勒冈；步骤 8 三路）：WA 16 园 + Alder（6/19–8/28）15 周六逐号清单全对齐入站；联邦/俄勒冈 6/19–6/28 复核（含 6/28 新放首查）；Mazama 总数更新 129,170,185,172,187,197,177,205,200,192,176,203,211（RV 子集已查），KOA 仅 8/14 类型数 11→9；新订满删格记 soldOut：骗子桥 6/26、7/10，失望角 6/19、7/17，汇流 7/10，伊贝堡 7/10、7/24、8/14；回补：格雷兰 7/31 S35、36（替补周末只记计数）；韦纳奇湖 7/24 的 103 仍不可订、7/17 水电仅 139（既有），计划周末新水电位 0，无新 ⭐、无订位；EW 口径修正 9/4 水电仅 101、9/18 水电 25 位重列；骗子桥 8/28 起 QP 清单口径纠正（主持位/Van-only 剔除、真 RV 位补列，非一夜变化）；Hoh 团体位全 Reserved、标准位 0；新评价 0 条（小红书严格新 1 条无关、TheDyrt 50 点 delta 0、网页/官方 0 条）；公告：弗拉格勒堡 Marrowstone Point 临时关闭（Dec 29–Feb 1）、Millersylvania 全关条消失/关闭名单移出；Detroit 水位 1,449.50 英尺（12-29 14:15 PST）。
// 2026-12-31 复查（浏览器 A1–A4c + Alder + B1 联邦/KOA + B2 俄勒冈；步骤 8 三路）：WA 16 园 + Alder（6/19–8/28）15 周六逐号清单全对齐入站；联邦/俄勒冈 6/19–6/29 复核（含 6/29 新放首查；6/30 已于美西 12/30 早放出、探针记录不入表）；Mazama 总数更新 128,165,185,171,186,197,177,205,198,192,176,202,211（RV 子集已查），KOA 类型数与昨日完全一致；新订满删格记 soldOut：韦纳奇湖 6/26、太平洋海滩 8/7、莫兰 7/17 与 7/24、伊贝堡 6/26（格雷兰 7/31 非 ADA 订满为替补周末只记计数）；回补：失望角 8/28 新增 B93、B98 移出 soldOut；其余多为逐格被订走、无回补；韦纳奇湖 7/24 的 103 仍不可订、7/17 水电仍仅 139（既有）、9/25 水电 25→23，计划周末新水电位 0，无新 ⭐、无订位；Hoh 团体位全 Reserved、标准位 0；Cougar Rock 6/28 仅剩 E013、6/29 现 0；新评价 0 条（小红书严格新 1 条无关、TheDyrt 仅 Tumalo +1/Nehalem -1 且最新日期未变、网页/官方 0 条）；公告：Grayland 三处入海滩车道因侵蚀关闭（Posted Dec 30, 2026，非营地关闭）；Detroit 水位 1,450.04 英尺（12-30 13:45 PST）。
// 2027-01-01 复查（CST 命名，美西 2026-12-31 下午现查；浏览器 A1–A4c + Alder/SaltCreek + B1 联邦/KOA + B2 俄勒冈；步骤 8 三路）：WA 16 园 + Alder（6/19–8/28）15 周六逐号清单全对齐入站；联邦/俄勒冈 6/19–6/30 复核（6/30 正式入表，7/1 探针未放、2027-01-01 美西清晨放号）；Mazama 总数更新 126,162,185,171,185,197,176,205,197,192,176,202,211（RV 子集已查），KOA 类型数与昨日完全一致；新订满删格记 soldOut：沃登堡 8/28 与 9/18、格雷兰 9/4、失望角 8/14；回补：弗拉格勒堡 6/26 新增 L63、L81 移出 soldOut，汇流 8/28 回补 7、8，林肯岩 8/28 B56 回补，Kalaloch 6/20 +1；其余多为逐格被订走；韦纳奇湖 7/24 的 103 仍不可订、7/17 水电仍仅 139（既有）、8/28 水电 18→17，计划周末新水电位 0，无新 ⭐、无订位；Hoh 团体位全 Reserved、标准位 0；Cougar Rock 6/19、6/26–6/30 全 0；盐溪 CampLife 实测未开窗，2027-01-01 00:01 PT（北京时间 16:01）开放、开放后首查；新评价：TheDyrt 史蒂文斯堡 Lala B. 2026-12-31、Nehalem Bay Ursula H. 2026-12-28（昨日后显示）2 条入详情，网页/官方 0 条；Detroit 水位 1,450.59 英尺（12-31 14:00 PST）。
// 2027-01-02 复查（CST 命名，美西 2027-01-01 下午现查；浏览器 A1–A4 + Alder/SaltCreek + B1 联邦 + B2 俄勒冈；步骤 8 三路）：WA 16 园 + Alder（6/19–8/28）15 周六逐号清单全对齐入站；联邦/俄勒冈 6/19–7/1 复核（7/1 今晨放号首查入表，13 天序列入 checkNote）；Mazama 总数更新 119,161,185,170,185,197,176,205,197,191,174,202,211（RV 子集已查），KOA 类型数与昨日完全一致；新订满删格记 soldOut：骗子桥 7/24 与 8/14（非 ADA 订满仅剩 ADA）、太平洋海滩 6/26、失望角 8/21 与 8/28、沃登堡 7/17、莫兰 8/28；回补：格雷兰 6/19 L91 移出 soldOut，太平洋海滩 8/28 B39、莫兰 8/7 Mid47、汽船岩 7/17 Dune313、林肯岩 9/25 B50；莫兰 9/18、9/25 北营地整环 19 位今日新出（昨日整环缺席、两次现查一致，疑系统新放/季期更新）照实入站；其余多为逐格被订走；韦纳奇湖 7/24 的 103 仍不可订、7/17 水电仍仅 139（既有）、8/28 水电 17→14，计划周末新水电位 0，无新 ⭐、无订位；Hoh 标准位 7/1 现 1（A 环 Site 1）、团体位全 Reserved；Cougar Rock 6/22 现 2、6/30 现 1（E027）、7/1 现 0；盐溪 2027 年预订已开放但 CampLife 强制登录查位，15 周六未查到（非订满），需用户账号首查，站上原行不动；新评价：TheDyrt 贝弗利海滩 Ursula H.、Nehalem Bay Ian L.、Harris Beach Bob B.（均 2026-12-31、昨日后显示）3 条 + 小红书汇流日间看雪景提及 1 条入详情，网页/官方 0 条；Detroit 水位 1,450.78 英尺（2027-01-01 13:15 PST）。
export const BOOKING_CHECKED_AT = "2027-01-02";
export const BOOKING_RESERVATION_FEE = 8;

export const BOOKING_WEEKENDS: BookingWeekend[] = [
  {
    arrival: "2027-06-19",
    label: "6月19日周六",
    parks: [
      {
        campId: 5,
        sites: [
          { site: "130号", hookup: "水电", pad: "54×14英尺 pull-through", fee: 51, quality: "star", qualityNote: "北营地水电位·部分接驳无排污", status: "booked", confirmation: "IWWA27-3600548B1" },
        ],
      },
      {
        campId: 30,
        sites: [
          { site: "Midway 51号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "Midway·近 Cascade Lake 游泳区" },
        ],
        more: "01-02 现查 1/1，完整清单已逐号定版",
      },
      {
        campId: 9,
        sites: [
          { site: "Loop A 14–16号", hookup: "供电", fee: 51, quality: "good", qualityNote: "临海供电位" },
          { site: "Loop B 38号", hookup: "供电", fee: 46 },
          { site: "Loop B 58号", hookup: "无接驳", fee: 37 },
        ],
        more: "01-02 现查 6/5，完整清单已逐号定版",
      },

      {
        campId: 43,
        sites: [
          { site: "18、22、25、34号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "标准位" },
          { site: "31号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "标准位" },
          { site: "32–33号", hookup: "无接驳", pad: "32、33号双营位，需同订", fee: 43, quality: "good", qualityNote: "标准位" },
          { site: "49号", hookup: "无接驳", fee: 31, quality: "good", qualityNote: "标准位" },
          { site: "53–62号", hookup: "全接驳", fee: 46 },
          { site: "64号", hookup: "全接驳", fee: 51 },
        ],
        more: "01-02 现查 20/19，完整清单已逐号定版",
      },
      {
        campId: 3,
        sites: [
          { site: "14–15、36、38号", hookup: "全接驳", fee: 56, quality: "good", qualityNote: "东营地" },
          { site: "21–22、24、26号", hookup: "水电", fee: 51, quality: "good", qualityNote: "东营地" },
          { site: "42–44、78号", hookup: "全接驳", fee: 56, quality: "good", qualityNote: "西营地" },
          { site: "45–46、50–51、70、72号", hookup: "水电", fee: 51, quality: "good", qualityNote: "西营地" },
          { site: "301–304、311–312、314–325号", hookup: "水电", fee: 51, quality: "good", qualityNote: "Elk Plain" },
          { site: "401、404、408–413、418、420–424号", hookup: "水电", fee: 51 },
        ],
        more: "01-02 现查 53/50，完整清单已逐号定版",
      },
      {
        campId: 12,
        sites: [
          { site: "Back In 30A（400环）", hookup: "全接驳", fee: 96, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Back In 30A 铺装（100区）", hookup: "全接驳", fee: 100, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Pull Thru 30A（300区）", hookup: "全接驳", fee: 102, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Pull Thru 30A 铺装（100区）", hookup: "全接驳", fee: 104, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Back In 50/30A 铺装（100区）", hookup: "全接驳", pad: "仅剩3席", fee: 108, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Pull Thru 50/30A 铺装（100区）", hookup: "全接驳", fee: 111, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Back In 30A 高级（200区）", hookup: "全接驳", pad: "仅剩2席", fee: 124, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Back In 50/30A（400环）", hookup: "全接驳", pad: "仅剩1席", fee: 103, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Back In 50/30A 高级（200区）", hookup: "全接驳", fee: 131, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Pull Thru 30A 豪华庭院", hookup: "全接驳", fee: 150, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Pull Thru 50/30A 豪华庭院", hookup: "全接驳", fee: 157, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Back In 50/30A 豪华庭院", hookup: "全接驳", pad: "仅剩1席", fee: 144, quality: "good", qualityNote: "高级位·带庭院" },
        ],
        more: "01-02 现查 类型数不变（12 类）",
      },
      {
        campId: 28,
        sites: [
          { site: "Lower 65号", hookup: "无接驳", fee: 43 },
        ],
        more: "01-02 现查 1/1，完整清单已逐号定版",
      },
      {
        campId: 27,
        sites: [
          { site: "40号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "Loop 2 河边区·接驳须逐号核对" },
        ],
        more: "01-02 现查 1/1，完整清单已逐号定版",
      },

      {
        campId: 26,
        sites: [
          { site: "Left Beach 91号", hookup: "水电", fee: 51 },
        ],
        more: "01-02 现查 2/1，完整清单已逐号定版",
      },
    ],
  },
  {
    arrival: "2027-06-26",
    label: "6月26日周六",
    parks: [

      {
        campId: 25,
        sites: [
          { site: "Beach Campground 21、35、43号", hookup: "全接驳", fee: 51, quality: "good", qualityNote: "Beach Campground·全接驳多数有海景" },
          { site: "Upper Forest 68号", hookup: "无接驳", fee: 37 },
        ],
        more: "01-02 现查 4/4，完整清单已逐号定版",
      },
      {
        campId: 30,
        sites: [
          { site: "Midway 59号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "Midway·近 Cascade Lake 游泳区" },
        ],
        more: "01-02 现查 1/1，完整清单已逐号定版",
      },

      {
        campId: 16,
        sites: [
          { site: "Loop B 74–76号", hookup: "水电", fee: 51, quality: "good", qualityNote: "B区·部分接驳" },
        ],
        more: "01-02 现查 3/3，完整清单已逐号定版",
      },

      {
        campId: 43,
        sites: [
          { site: "18、20、22、25号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "标准位" },
          { site: "42号", hookup: "无接驳", fee: 31, quality: "good", qualityNote: "标准位" },
          { site: "53–62号", hookup: "全接驳", fee: 46 },
        ],
        more: "01-02 现查 16/15，完整清单已逐号定版",
      },
      {
        campId: 3,
        sites: [
          { site: "5、12、36号", hookup: "全接驳", fee: 56, quality: "good", qualityNote: "东营地" },
          { site: "19、21–22、29号", hookup: "水电", fee: 51, quality: "good", qualityNote: "东营地" },
          { site: "42–44、78号", hookup: "全接驳", fee: 56, quality: "good", qualityNote: "西营地" },
          { site: "45–46、49–50、70、72号", hookup: "水电", fee: 51, quality: "good", qualityNote: "西营地" },
          { site: "301–307、311–325号", hookup: "水电", fee: 51, quality: "good", qualityNote: "Elk Plain" },
          { site: "401、404、408–413、417–418、420–425号", hookup: "水电", fee: 51 },
        ],
        more: "01-02 现查 58/55，完整清单已逐号定版",
      },
      {
        campId: 12,
        sites: [
          { site: "Back In 30A（400环）", hookup: "全接驳", fee: 96, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Back In 30A 铺装（100区）", hookup: "全接驳", pad: "仅剩3席", fee: 100, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Pull Thru 30A（300区）", hookup: "全接驳", fee: 102, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Back In 50/30A（400环）", hookup: "全接驳", pad: "仅剩1席", fee: 103, quality: "good", qualityNote: "标准全接驳位; 12-14 退订回补" },
          { site: "Pull Thru 30A 铺装（100区）", hookup: "全接驳", fee: 104, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Back In 50/30A 铺装（100区）", hookup: "全接驳", pad: "仅剩1席", fee: 113, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Pull Thru 50/30A 铺装（100区）", hookup: "全接驳", fee: 111, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Back In 30A 高级（200区）", hookup: "全接驳", fee: 124, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Back In 50/30A 高级（200区）", hookup: "全接驳", fee: 131, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Pull Thru 30A 豪华庭院", hookup: "全接驳", pad: "仅剩1席", fee: 153, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Pull Thru 50/30A 豪华庭院", hookup: "全接驳", fee: 157, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Pull Thru 30A 豪华庭院狗围栏", hookup: "全接驳", pad: "仅剩1席", fee: 167, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Pull Thru 50/30A 豪华庭院狗围栏", hookup: "全接驳", pad: "仅剩1席", fee: 174, quality: "good", qualityNote: "高级位·带庭院" },
        ],
        more: "01-02 现查 类型数不变（12 类）",
      },

      {
        campId: 40,
        sites: [
          { site: "Loop C 92号", hookup: "水电", fee: 51, quality: "good", qualityNote: "C环·水电位" },
        ],
        more: "01-02 现查 1/1，完整清单已逐号定版",
      },
      {
        campId: 26,
        sites: [
          { site: "18号", hookup: "全接驳", fee: 56 },
        ],
        more: "01-02 现查 3/1，完整清单已逐号定版",
      },
      {
        campId: 28,
        sites: [
          { site: "Lower 63号", hookup: "无接驳", fee: 43 },
          { site: "Lower 81号", hookup: "全接驳", fee: 51, quality: "good", qualityNote: "下环·全接驳临海区" },
        ],
        more: "01-02 现查 2/2，完整清单已逐号定版",
      },
    ],
  },
  {
    arrival: "2027-07-03",
    label: "7月3日周六",
    parks: [
      {
        campId: 43,
        sites: [
          { site: "20、22、24号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "标准位" },
          { site: "42号", hookup: "无接驳", fee: 31, quality: "good", qualityNote: "标准位" },
          { site: "54–56、58号", hookup: "全接驳", fee: 46 },
        ],
        more: "01-02 现查 8/8，完整清单已逐号定版",
      },
      {
        campId: 3,
        sites: [
          { site: "301–306、312–315、320–325号", hookup: "水电", fee: 51, quality: "good", qualityNote: "Elk Plain" },
          { site: "401、404、410、412–413、417–418、420–422号", hookup: "水电", fee: 51 },
        ],
        more: "01-02 现查 29/26，完整清单已逐号定版",
      },
      { campId: 23, sites: [{ site: "RV 位 59 个可订", hookup: "无接驳", fee: 40 }], more: "RV 位总数 94（另 121 个帐篷-only 位、17 位兼算帐篷+RV；全园 215 个可订位 + 先到先得 Hiker/Biker 位），可订季至 9/27；本周六总可订 119 位（01-02 现查）；6/19–7/1 先到先得" },
      {
        campId: 12,
        sites: [
          { site: "Back In 50/30A（400环）", hookup: "全接驳", pad: "仅剩1席", fee: 103, quality: "good", qualityNote: "标准全接驳位" },
        ],
        more: "01-02 现查 类型数不变（1 类，7/3 仅剩 1 席 $103）",
      },

    ],
  },
  {
    arrival: "2027-07-10",
    label: "7月10日周六",
    parks: [

      {
        campId: 5,
        sites: [
          { site: "108、115、117、123、125、127、153、159、175、179、185、188、197号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "北营地五星区" },
          { site: "143、173号", hookup: "无接驳", fee: 31, quality: "good", qualityNote: "北营地五星区" },
        ],
        more: "01-02 现查 17/15，完整清单已逐号定版",
      },
      {
        campId: 28,
        sites: [
          { site: "Lower 81号", hookup: "全接驳", fee: 51, quality: "good", qualityNote: "下环·全接驳临海区" },
          { site: "Upper 34号", hookup: "无接驳", pad: "34号场地 42×33英尺；仅列帐篷/Van-Camper，订前请与公园确认", fee: 37, quality: "good", qualityNote: "上环·林间无接驳区" },
          { site: "Upper 44号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "上环·林间无接驳区" },
        ],
        more: "01-02 现查 3/3，完整清单已逐号定版",
      },
      {
        campId: 9,
        sites: [
          { site: "Loop A 15号", hookup: "供电", fee: 51, quality: "good", qualityNote: "临海供电位" },
        ],
        more: "01-02 现查 1/1，完整清单已逐号定版",
      },
      {
        campId: 16,
        sites: [
          { site: "Loop B 93–94号", hookup: "无接驳", fee: 43 },
        ],
        more: "01-02 现查 2/2，完整清单已逐号定版",
      },
      {
        campId: 25,
        sites: [
          { site: "Beach Campground 46号", hookup: "全接驳", fee: 56, quality: "good", qualityNote: "Beach Campground·全接驳多数有海景" },
        ],
        more: "01-02 现查 1/1，完整清单已逐号定版",
      },
      {
        campId: 40,
        sites: [
          { site: "Loop A 8、26号", hookup: "无接驳", fee: 37 },
          { site: "Loop C 70号", hookup: "水电", fee: 46, quality: "good", qualityNote: "C环·水电位" },
          { site: "Loop C 79号", hookup: "水电", fee: 51, quality: "good", qualityNote: "C环·水电位" },
        ],
        more: "01-02 现查 5/4，完整清单已逐号定版",
      },

      {
        campId: 3,
        sites: [
          { site: "5–6、12、33、36–37号", hookup: "全接驳", fee: 56, quality: "good", qualityNote: "东营地" },
          { site: "21–22、24–25、27号", hookup: "水电", fee: 51, quality: "good", qualityNote: "东营地" },
          { site: "42–43、78号", hookup: "全接驳", fee: 56, quality: "good", qualityNote: "西营地" },
          { site: "45–46、51、70号", hookup: "水电", fee: 51, quality: "good", qualityNote: "西营地" },
          { site: "303–304、306、316、321–324号", hookup: "水电", fee: 51, quality: "good", qualityNote: "Elk Plain" },
          { site: "401、404、408、410、412–413、417–418、420–425号", hookup: "水电", fee: 51 },
        ],
        more: "01-02 现查 43/40，完整清单已逐号定版",
      },
      { campId: 23, sites: [{ site: "RV 位 80 个可订", hookup: "无接驳", fee: 40 }], more: "RV 位总数 94（另 121 个帐篷-only 位、17 位兼算帐篷+RV；全园 215 个可订位 + 先到先得 Hiker/Biker 位），可订季至 9/27；本周六总可订 161 位（01-02 现查）；6/19–7/1 先到先得" },
      {
        campId: 12,
        sites: [
          { site: "Back In 30A（400环）", hookup: "全接驳", fee: 96, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Back In 30A 铺装（100区）", hookup: "全接驳", fee: 100, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Pull Thru 30A（300区）", hookup: "全接驳", fee: 102, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Pull Thru 30A 铺装（100区）", hookup: "全接驳", fee: 104, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Back In 50/30A 铺装（100区）", hookup: "全接驳", fee: 108, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Pull Thru 50/30A 铺装（100区）", hookup: "全接驳", fee: 111, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Back In 30A 高级（200区）", hookup: "全接驳", pad: "仅剩2席", fee: 124, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Back In 50/30A（400环）", hookup: "全接驳", pad: "仅剩1席", fee: 103, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Pull Thru 30A 豪华庭院", hookup: "全接驳", fee: 150, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Pull Thru 50/30A 豪华庭院", hookup: "全接驳", fee: 157, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Back In 50/30A 豪华庭院", hookup: "全接驳", pad: "仅剩1席", fee: 144, quality: "good", qualityNote: "高级位·带庭院" },
        ],
        more: "01-02 现查 类型数不变（11 类）",
      },
    ],
  },
  {
    arrival: "2027-07-17",
    label: "7月17日周六",
    parks: [
      {
        campId: 27,
        sites: [
          { site: "9号", hookup: "全接驳", fee: 51 },
        ],
        more: "01-02 现查 1/1，完整清单已逐号定版",
      },
      {
        campId: 1,
        sites: [
          { site: "Quarry Pond 303号", hookup: "水电", fee: 46 },
        ],
        more: "01-02 现查 2/1，完整清单已逐号定版",
      },
      {
        campId: 5,
        sites: [
          { site: "106号", hookup: "水电 pull-through", fee: 46, quality: "star", qualityNote: "北营地水电位·部分接驳无排污", status: "booked", confirmation: "IWWA27-3600662B1" },
          { site: "138、175号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "北营地五星区" },
          { site: "139号", hookup: "水电", fee: 46, quality: "star", qualityNote: "北营地水电位·部分接驳无排污" },
        ],
        more: "01-02 现查 5/3，水电 1 位，完整清单已逐号定版（139 号水电既有、计划周末新水电位 0）",
      },
      {
        campId: 44,
        sites: [
          { site: "Dune Loop 313号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "Dune环·近游乐场家庭区" },
          { site: "Sage Loop 3号", hookup: "全接驳", fee: 56 },
          { site: "Sage Loop 304、311号", hookup: "无接驳", fee: 43 },
          { site: "Sage Loop 312号", hookup: "无接驳", pad: "30×20英尺", fee: 43 },
        ],
        more: "01-02 现查 7/5，完整清单已逐号定版",
      },
      {
        campId: 9,
        sites: [
          { site: "Loop A 15号", hookup: "供电", fee: 51, quality: "good", qualityNote: "临海供电位" },
        ],
        more: "01-02 现查 1/1，完整清单已逐号定版",
      },

      {
        campId: 40,
        sites: [
          { site: "Loop A 2、4、6、9–10号", hookup: "无接驳", fee: 43 },
          { site: "Loop A 3、8、21、26号", hookup: "无接驳", fee: 37 },
          { site: "Loop C 71号", hookup: "水电", fee: 51, quality: "good", qualityNote: "C环·水电位" },
        ],
        more: "01-02 现查 10/10，完整清单已逐号定版",
      },
      {
        campId: 42,
        sites: [
          { site: "21号", hookup: "水电", fee: 51, quality: "good", qualityNote: "主环" },
        ],
        more: "01-02 现查 2/1，完整清单已逐号定版",
      },
      {
        campId: 43,
        sites: [
          { site: "18、20、25号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "标准位" },
          { site: "32–33号", hookup: "无接驳", pad: "32、33号双营位，需同订", fee: 43, quality: "good", qualityNote: "标准位" },
          { site: "42号", hookup: "无接驳", fee: 31, quality: "good", qualityNote: "标准位" },
          { site: "54、56–59号", hookup: "全接驳", fee: 46 },
          { site: "68号", hookup: "全接驳", fee: 56 },
          { site: "76号", hookup: "全接驳", fee: 51 },
        ],
        more: "01-02 现查 14/13，完整清单已逐号定版",
      },
      {
        campId: 3,
        sites: [
          { site: "7、40号", hookup: "全接驳", fee: 56, quality: "good", qualityNote: "东营地" },
          { site: "21–22、24、28号", hookup: "水电", fee: 51, quality: "good", qualityNote: "东营地" },
          { site: "50号", hookup: "水电", fee: 51, quality: "good", qualityNote: "西营地" },
          { site: "317号", hookup: "水电", fee: 51, quality: "good", qualityNote: "Elk Plain" },
          { site: "401、404、408–413、417–418、420–423号", hookup: "水电", fee: 51 },
        ],
        more: "01-02 现查 25/22，完整清单已逐号定版",
      },
      { campId: 23, sites: [{ site: "RV 位 81 个可订", hookup: "无接驳", fee: 40 }], more: "RV 位总数 94（另 121 个帐篷-only 位、17 位兼算帐篷+RV；全园 215 个可订位 + 先到先得 Hiker/Biker 位），可订季至 9/27；本周六总可订 185 位（01-02 现查）；6/19–7/1 先到先得" },
      {
        campId: 12,
        sites: [
          { site: "Back In 30A（400环）", hookup: "全接驳", fee: 96, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Back In 30A 铺装（100区）", hookup: "全接驳", pad: "仅剩3席", fee: 100, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Pull Thru 30A（300区）", hookup: "全接驳", fee: 102, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Pull Thru 30A 铺装（100区）", hookup: "全接驳", fee: 104, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Back In 50/30A 铺装（100区）", hookup: "全接驳", fee: 108, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Pull Thru 50/30A 铺装（100区）", hookup: "全接驳", fee: 111, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Back In 30A 高级（200区）", hookup: "全接驳", fee: 124, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Back In 50/30A（400环）", hookup: "全接驳", pad: "仅剩1席", fee: 103, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Back In 50/30A 高级（200区）", hookup: "全接驳", fee: 131, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Pull Thru 30A 豪华庭院", hookup: "全接驳", fee: 150, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Pull Thru 50/30A 豪华庭院", hookup: "全接驳", fee: 157, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Back In 50/30A 豪华庭院", hookup: "全接驳", pad: "仅剩1席", fee: 144, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Pull Thru 30A 狗围栏", hookup: "全接驳", pad: "仅剩1席", fee: 121, quality: "good", qualityNote: "标准全接驳位" },
        ],
        more: "01-02 现查 类型数不变（13 类）",
      },

    ],
  },
  {
    arrival: "2027-07-24",
    label: "7月24日周六",
    parks: [
      {
        campId: 26,
        sites: [
          { site: "Left Beach 106号", hookup: "无接驳", fee: 43 },
        ],
        more: "01-02 现查 3/1，完整清单已逐号定版",
      },
      {
        campId: 27,
        sites: [
          { site: "39、41–44、46号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "Loop 2 河边区·接驳须逐号核对" },
          { site: "53号", hookup: "全接驳", fee: 51 },
        ],
        more: "01-02 现查 8/7，完整清单已逐号定版",
      },

      {
        campId: 5,
        sites: [
          { site: "105、114–115、131–132、136、138、140、142、148、175、193号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "北营地五星区" },
          { site: "143、147号", hookup: "无接驳", fee: 31, quality: "good", qualityNote: "北营地五星区" },
        ],
        more: "01-02 现查 16/14，完整清单已逐号定版（103 仍不可订、无水电位）",
      },

      {
        campId: 9,
        sites: [
          { site: "Loop B 38号", hookup: "供电", fee: 46 },
          { site: "Loop B 60、64号", hookup: "供电", fee: 51 },
        ],
        more: "01-02 现查 4/3，完整清单已逐号定版",
      },
      {
        campId: 16,
        sites: [
          { site: "Loop C 124、126–127、159、161、177、180号", hookup: "无接驳", fee: 43 },
        ],
        more: "01-02 现查 7/7，完整清单已逐号定版",
      },
      {
        campId: 25,
        sites: [
          { site: "Beach Campground 34号", hookup: "全接驳", fee: 56, quality: "good", qualityNote: "Beach Campground·全接驳多数有海景" },
        ],
        more: "01-02 现查 1/1，完整清单已逐号定版",
      },
      {
        campId: 40,
        sites: [
          { site: "Loop A 1、3、5、7–8、14、18–19、23号", hookup: "无接驳", fee: 37 },
          { site: "Loop A 2、4号", hookup: "无接驳", fee: 43 },
        ],
        more: "01-02 现查 11/11，完整清单已逐号定版",
      },

      {
        campId: 44,
        sites: [
          { site: "Bay Loop 151号", hookup: "全接驳", fee: 56 },
        ],
        more: "01-02 现查 1/1，完整清单已逐号定版",
      },
      {
        campId: 43,
        sites: [
          { site: "18、25、34–35号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "标准位" },
          { site: "42、49号", hookup: "无接驳", fee: 31, quality: "good", qualityNote: "标准位" },
          { site: "55–60、62号", hookup: "全接驳", fee: 46 },
        ],
        more: "01-02 现查 14/13，完整清单已逐号定版",
      },
      {
        campId: 3,
        sites: [
          { site: "10、36、38–40号", hookup: "全接驳", fee: 56, quality: "good", qualityNote: "东营地" },
          { site: "24、26号", hookup: "水电", fee: 51, quality: "good", qualityNote: "东营地" },
          { site: "71、75号", hookup: "全接驳", fee: 56, quality: "good", qualityNote: "西营地" },
          { site: "301–307、316–319、321–325号", hookup: "水电", fee: 51, quality: "good", qualityNote: "Elk Plain" },
          { site: "401、404、408–413、417–418、420–423号", hookup: "水电", fee: 51 },
        ],
        more: "01-02 现查 42/39，完整清单已逐号定版",
      },
      { campId: 23, sites: [{ site: "RV 位 73 个可订", hookup: "无接驳", fee: 40 }], more: "RV 位总数 94（另 121 个帐篷-only 位、17 位兼算帐篷+RV；全园 215 个可订位 + 先到先得 Hiker/Biker 位），可订季至 9/27；本周六总可订 170 位（01-02 现查）；6/19–7/1 先到先得" },
      {
        campId: 12,
        sites: [
          { site: "Back In 30A（400环）", hookup: "全接驳", fee: 96, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Back In 30A 铺装（100区）", hookup: "全接驳", fee: 100, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Pull Thru 30A（300区）", hookup: "全接驳", fee: 102, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Pull Thru 30A 铺装（100区）", hookup: "全接驳", fee: 104, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Back In 50/30A 铺装（100区）", hookup: "全接驳", fee: 108, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Pull Thru 50/30A 铺装（100区）", hookup: "全接驳", fee: 111, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Back In 30A 高级（200区）", hookup: "全接驳", fee: 124, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Back In 50/30A（400环）", hookup: "全接驳", pad: "仅剩1席", fee: 103, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Back In 50/30A 高级（200区）", hookup: "全接驳", fee: 131, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Pull Thru 30A 豪华庭院", hookup: "全接驳", fee: 150, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Pull Thru 50/30A 豪华庭院", hookup: "全接驳", fee: 157, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Back In 50/30A 豪华庭院", hookup: "全接驳", pad: "仅剩1席", fee: 144, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Pull Thru 30A 豪华庭院狗围栏", hookup: "全接驳", pad: "仅剩1席", fee: 167, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Pull Thru 50/30A 豪华庭院狗围栏", hookup: "全接驳", pad: "仅剩1席", fee: 174, quality: "good", qualityNote: "高级位·带庭院" },
        ],
        more: "01-02 现查 类型数不变（14 类）",
      },
      {
        campId: 2,
        sites: [
          { site: "223号", hookup: "水电", fee: 46, qualityNote: "01-02 现查逐号" },
        ],
        more: "01-02 现查 1/1，完整清单已逐号定版",
      },
      {
        campId: 28,
        sites: [
          { site: "Lower 95号", hookup: "无接驳", fee: 43 },
        ],
        more: "01-02 现查 1/1，完整清单已逐号定版",
      },
    ],
  },
  {
    arrival: "2027-08-07",
    label: "8月7日周六",
    parks: [
      {
        campId: 26,
        sites: [
          { site: "Left Beach 88号", hookup: "水电", fee: 51 },
        ],
        more: "01-02 现查 1/1，完整清单已逐号定版",
      },
      {
        campId: 27,
        sites: [
          { site: "2、11、28、33、56号", hookup: "全接驳", fee: 56 },
          { site: "4、10、12、14、27、29、38、50、53号", hookup: "全接驳", fee: 51 },
          { site: "39–44号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "Loop 2 河边区·接驳须逐号核对" },
        ],
        more: "01-02 现查 21/20，完整清单已逐号定版",
      },
      {
        campId: 1,
        sites: [
          { site: "Lower Loop A 85–87号", hookup: "水电", fee: 51 },
          { site: "Quarry Pond 310、314、339、359号", hookup: "水电", fee: 46 },
        ],
        more: "01-02 现查 10/7，完整清单已逐号定版",
      },
      {
        campId: 5,
        sites: [
          { site: "108、115、117、119、127、132、134、136、138、140、142、175、188、191、193号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "北营地五星区" },
          { site: "116、189号", hookup: "水电", fee: 51, quality: "star", qualityNote: "北营地水电位·部分接驳无排污" },
          { site: "143、145、173号", hookup: "无接驳", fee: 31, quality: "good", qualityNote: "北营地五星区" },
        ],
        more: "01-02 现查 22/20，水电 2 位，完整清单已逐号定版",
      },
      {
        campId: 28,
        sites: [
          { site: "Upper 34号", hookup: "无接驳", pad: "34号场地 42×33英尺；仅列帐篷/Van-Camper，订前请与公园确认", fee: 37, quality: "good", qualityNote: "上环·林间无接驳区" },
        ],
        more: "01-02 现查 1/1，完整清单已逐号定版",
      },
      {
        campId: 30,
        sites: [
          { site: "Midway 38号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "Midway·近 Cascade Lake 游泳区" },
          { site: "Midway 47号", hookup: "无接驳", pad: "45×10英尺；仅列帐篷/Van-Camper，订前请与公园确认", fee: 31, quality: "good", qualityNote: "Midway·近 Cascade Lake 游泳区" },
        ],
        more: "01-02 现查 2/2，完整清单已逐号定版",
      },
      {
        campId: 44,
        sites: [
          { site: "Sage Loop 312号", hookup: "无接驳", pad: "30×20英尺", fee: 43 },
        ],
        more: "01-02 现查 3/1，完整清单已逐号定版",
      },
      {
        campId: 40,
        sites: [
          { site: "Loop A 1、7、14、23、26–27号", hookup: "无接驳", fee: 37 },
          { site: "Loop A 24号", hookup: "无接驳", fee: 43 },
          { site: "Loop B 37、42、46号", hookup: "全接驳", fee: 51, quality: "good", qualityNote: "B环·全接驳" },
          { site: "Loop C 75号", hookup: "水电", fee: 51, quality: "good", qualityNote: "C环·水电位" },
        ],
        more: "01-02 现查 11/11，完整清单已逐号定版",
      },
      {
        campId: 41,
        sites: [
          { site: "6号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "主营地" },
        ],
        more: "01-02 现查 1/1，完整清单已逐号定版",
      },
      {
        campId: 42,
        sites: [
          { site: "19、32号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "主环" },
        ],
        more: "01-02 现查 3/2，完整清单已逐号定版",
      },
      {
        campId: 43,
        sites: [
          { site: "18、22、24–25、35号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "标准位" },
          { site: "31号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "标准位" },
          { site: "32–33号", hookup: "无接驳", pad: "32、33号双营位，需同订", fee: 43, quality: "good", qualityNote: "标准位" },
          { site: "42号", hookup: "无接驳", fee: 31, quality: "good", qualityNote: "标准位" },
          { site: "52、54–60号", hookup: "全接驳", fee: 46 },
          { site: "76号", hookup: "全接驳", fee: 51 },
        ],
        more: "01-02 现查 18/18，完整清单已逐号定版",
      },
      {
        campId: 3,
        sites: [
          { site: "1、35号", hookup: "全接驳", fee: 56, quality: "good", qualityNote: "东营地" },
          { site: "70号", hookup: "水电", fee: 51, quality: "good", qualityNote: "西营地" },
          { site: "301–307、311–318、321–325号", hookup: "水电", fee: 51, quality: "good", qualityNote: "Elk Plain" },
          { site: "401、404、408、410、412–413、417–418、420–425号", hookup: "水电", fee: 51 },
        ],
        more: "01-02 现查 40/37，完整清单已逐号定版",
      },
      { campId: 23, sites: [{ site: "RV 位 85 个可订", hookup: "无接驳", fee: 40 }], more: "RV 位总数 94（另 121 个帐篷-only 位、17 位兼算帐篷+RV；全园 215 个可订位 + 先到先得 Hiker/Biker 位），可订季至 9/27；本周六总可订 197 位（01-02 现查）；6/19–7/1 先到先得" },
      {
        campId: 12,
        sites: [
          { site: "Back In 30A（400环）", hookup: "全接驳", fee: 96, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Back In 30A 铺装（100区）", hookup: "全接驳", pad: "仅剩2席", fee: 103, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Pull Thru 30A（300区）", hookup: "全接驳", fee: 102, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Pull Thru 30A 铺装（100区）", hookup: "全接驳", fee: 104, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Back In 50/30A 铺装（100区）", hookup: "全接驳", pad: "仅剩3席", fee: 108, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Pull Thru 50/30A 铺装（100区）", hookup: "全接驳", fee: 111, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Back In 50/30A（400环）", hookup: "全接驳", pad: "仅剩1席", fee: 103, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Back In 50/30A 高级（200区）", hookup: "全接驳", pad: "仅剩2席", fee: 131, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Pull Thru 30A 豪华庭院", hookup: "全接驳", fee: 150, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Pull Thru 50/30A 豪华庭院", hookup: "全接驳", fee: 157, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Pull Thru 50/30A 狗围栏", hookup: "全接驳", pad: "仅剩1席", fee: 128, quality: "good", qualityNote: "标准全接驳位" },
        ],
        more: "01-02 现查 类型数不变（11 类）",
      },
      {
        campId: 2,
        sites: [
          { site: "225号", hookup: "水电", fee: 46, qualityNote: "01-02 现查逐号" },
        ],
        more: "01-02 现查 3/1，完整清单已逐号定版",
      },

      {
        campId: 16,
        sites: [
          { site: "Loop B 100号", hookup: "无接驳", fee: 43 },
          { site: "Loop C 137号", hookup: "无接驳", fee: 43 },
        ],
        more: "01-02 现查 2/2，完整清单已逐号定版",
      },
    ],
  },
  {
    arrival: "2027-08-14",
    label: "8月14日周六",
    parks: [
      {
        campId: 26,
        sites: [
          { site: "12、14号", hookup: "全接驳", fee: 56 },
        ],
        more: "01-02 现查 2/2，完整清单已逐号定版",
      },
      {
        campId: 27,
        sites: [
          { site: "2、5、33号", hookup: "全接驳", fee: 56 },
          { site: "4、6、9–10、12、16、21、59号", hookup: "全接驳", fee: 51 },
          { site: "40、46号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "Loop 2 河边区·接驳须逐号核对" },
          { site: "57号", hookup: "全接驳", pad: "57号垫位机动性差", fee: 51 },
        ],
        more: "01-02 现查 15/14，完整清单已逐号定版",
      },

      {
        campId: 5,
        sites: [
          { site: "107–108、110、112、114–115、117、129、131–132、134、136、138、140、148、151、153、155、162–164、167、175、185–186、188、190、193、195、197号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "北营地五星区" },
          { site: "130、154、192号", hookup: "水电", fee: 51, quality: "star", qualityNote: "北营地水电位·部分接驳无排污" },
          { site: "145、147、171号", hookup: "无接驳", fee: 31, quality: "good", qualityNote: "北营地五星区" },
          { site: "184、187号", hookup: "水电", fee: 46, quality: "star", qualityNote: "北营地水电位·部分接驳无排污" },
        ],
        more: "01-02 现查 40/38，水电 5 位，完整清单已逐号定版",
      },
      {
        campId: 28,
        sites: [
          { site: "Upper 29、44号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "上环·林间无接驳区" },
          { site: "Upper 30号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "上环·林间无接驳区" },
        ],
        more: "01-02 现查 3/3，完整清单已逐号定版",
      },
      {
        campId: 44,
        sites: [
          { site: "Dune Loop 125、313、322号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "Dune环·近游乐场家庭区" },
          { site: "Sage Loop 304–307号", hookup: "无接驳", fee: 43 },
          { site: "Sage Loop 312号", hookup: "无接驳", pad: "30×20英尺", fee: 43 },
        ],
        more: "01-02 现查 10/8，完整清单已逐号定版",
      },
      {
        campId: 9,
        sites: [
          { site: "Loop A 9号", hookup: "供电", fee: 51, quality: "good", qualityNote: "临海供电位" },
          { site: "Loop A 13号", hookup: "无接驳", fee: 43 },
          { site: "Loop B 25号", hookup: "供电", fee: 46 },
        ],
        more: "01-02 现查 3/3，完整清单已逐号定版",
      },

      {
        campId: 40,
        sites: [
          { site: "Loop A 2、24–25号", hookup: "无接驳", fee: 43 },
          { site: "Loop A 20–21号", hookup: "无接驳", fee: 37 },
          { site: "Loop B 29–30、49号", hookup: "全接驳", fee: 51, quality: "good", qualityNote: "B环·全接驳" },
          { site: "Loop C 68、80、84–85号", hookup: "水电", fee: 46, quality: "good", qualityNote: "C环·水电位" },
          { site: "Loop C 92号", hookup: "水电", fee: 51, quality: "good", qualityNote: "C环·水电位" },
        ],
        more: "01-02 现查 14/13，完整清单已逐号定版",
      },
      {
        campId: 41,
        sites: [
          { site: "2号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "主营地" },
        ],
        more: "01-02 现查 1/1，完整清单已逐号定版",
      },

      {
        campId: 43,
        sites: [
          { site: "18、22、24–25、34–35号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "标准位" },
          { site: "31号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "标准位" },
          { site: "42、49号", hookup: "无接驳", fee: 31, quality: "good", qualityNote: "标准位" },
          { site: "53–58、60–61号", hookup: "全接驳", fee: 46 },
          { site: "76号", hookup: "全接驳", fee: 51 },
        ],
        more: "01-02 现查 19/18，完整清单已逐号定版",
      },
      {
        campId: 3,
        sites: [
          { site: "301–307、311–321、324–325号", hookup: "水电", fee: 51, quality: "good", qualityNote: "Elk Plain" },
          { site: "401、404、408–413、417–418、420–425号", hookup: "水电", fee: 51 },
        ],
        more: "01-02 现查 39/36，完整清单已逐号定版",
      },
      { campId: 23, sites: [{ site: "RV 位 66 个可订", hookup: "无接驳", fee: 40 }], more: "RV 位总数 94（另 121 个帐篷-only 位、17 位兼算帐篷+RV；全园 215 个可订位 + 先到先得 Hiker/Biker 位），可订季至 9/27；本周六总可订 176 位（01-02 现查）；6/19–7/1 先到先得" },
      {
        campId: 12,
        sites: [
          { site: "Back In 30A（400环）", hookup: "全接驳", fee: 96, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Back In 30A 铺装（100区）", hookup: "全接驳", pad: "仅剩3席", fee: 100, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Pull Thru 30A 铺装（100区）", hookup: "全接驳", pad: "仅剩3席", fee: 107, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Back In 50/30A 铺装（100区）", hookup: "全接驳", pad: "仅剩1席", fee: 113, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Pull Thru 50/30A 铺装（100区）", hookup: "全接驳", fee: 111, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Back In 30A 高级（200区）", hookup: "全接驳", pad: "仅剩1席", fee: 124, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Back In 50/30A 高级（200区）", hookup: "全接驳", pad: "仅剩1席", fee: 136, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Pull Thru 30A 豪华庭院", hookup: "全接驳", fee: 150, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Pull Thru 50/30A 豪华庭院", hookup: "全接驳", fee: 157, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Pull Thru 30A 狗围栏", hookup: "全接驳", pad: "仅剩1席", fee: 121, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Pull Thru 30A 豪华庭院狗围栏", hookup: "全接驳", pad: "仅剩1席", fee: 167, quality: "good", qualityNote: "高级位·带庭院" },
        ],
        more: "01-02 现查 类型数不变（9 类）",
      },
      {
        campId: 2,
        sites: [
          { site: "232号", hookup: "水电", fee: 46, qualityNote: "01-02 现查逐号" },
        ],
        more: "01-02 现查 1/1，完整清单已逐号定版",
      },
     ],
  },
  {
    arrival: "2027-08-21",
    label: "8月21日周六",
    parks: [
      {
        campId: 26,
        sites: [
          { site: "41号", hookup: "全接驳", fee: 56 },
        ],
        more: "01-02 现查 3/1，完整清单已逐号定版",
      },
      {
        campId: 27,
        sites: [
          { site: "10、18、22、24、27、29、35–36、50–53、59号", hookup: "全接驳", fee: 51 },
          { site: "25号", hookup: "全接驳", pad: "25号排水差·pull-through", fee: 51 },
          { site: "33号", hookup: "全接驳", fee: 56 },
          { site: "39、41–44号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "Loop 2 河边区·接驳须逐号核对" },
          { site: "57号", hookup: "全接驳", pad: "57号垫位机动性差", fee: 51 },
        ],
        more: "01-02 现查 22/21，完整清单已逐号定版",
      },
      {
        campId: 1,
        sites: [
          { site: "Quarry Pond 308、310、318号", hookup: "水电", fee: 46 },
        ],
        more: "01-02 现查 6/3，完整清单已逐号定版",
      },
      {
        campId: 5,
        sites: [
          { site: "108、110、112、114–115、117、119、121–123、125、127、129、131–132、134、136、138、140、142、148、151、153、155、157、159–160、163–164、166–167、175、177、179、181、188、191、193、195、197号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "北营地五星区" },
          { site: "109号", hookup: "水电", fee: 46, quality: "star", qualityNote: "北营地水电位·部分接驳无排污" },
          { site: "143、145、147、171、173号", hookup: "无接驳", fee: 31, quality: "good", qualityNote: "北营地五星区" },
          { site: "189号", hookup: "水电", fee: 51, quality: "star", qualityNote: "北营地水电位·部分接驳无排污" },
        ],
        more: "01-02 现查 49/47，水电 2 位，完整清单已逐号定版",
      },
      {
        campId: 28,
        sites: [
          { site: "Lower 108号", hookup: "无接驳", fee: 43 },
          { site: "Upper 29号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "上环·林间无接驳区" },
          { site: "Upper 34号", hookup: "无接驳", pad: "34号场地 42×33英尺；仅列帐篷/Van-Camper，订前请与公园确认", fee: 37, quality: "good", qualityNote: "上环·林间无接驳区" },
        ],
        more: "01-02 现查 3/3，完整清单已逐号定版",
      },
      {
        campId: 30,
        sites: [
          { site: "Midway 64号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "Midway·近 Cascade Lake 游泳区" },
          { site: "Northend 94号", hookup: "无接驳", pad: "仅列帐篷/Van-Camper，订前请与公园确认", fee: 43, quality: "good", qualityNote: "Northend·林间私密区" },
        ],
        more: "01-02 现查 3/2，完整清单已逐号定版",
      },
      {
        campId: 44,
        sites: [
          { site: "Dune Loop 319号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "Dune环·近游乐场家庭区" },
          { site: "Sage Loop 307、310号", hookup: "无接驳", fee: 43 },
        ],
        more: "01-02 现查 6/3，完整清单已逐号定版",
      },
      {
        campId: 9,
        sites: [
          { site: "Loop A 11号", hookup: "供电", fee: 51, quality: "good", qualityNote: "临海供电位" },
          { site: "Loop B 19号", hookup: "供电", fee: 46 },
        ],
        more: "01-02 现查 3/2，完整清单已逐号定版",
      },
      {
        campId: 40,
        sites: [
          { site: "Loop A 1、7号", hookup: "无接驳", fee: 37 },
          { site: "Loop A 6、16号", hookup: "无接驳", fee: 43 },
          { site: "Loop B 34、42、49号", hookup: "全接驳", fee: 51, quality: "good", qualityNote: "B环·全接驳" },
          { site: "Loop B 43号", hookup: "全接驳", fee: 56, quality: "good", qualityNote: "B环·全接驳" },
          { site: "Loop C 88、90号", hookup: "水电", fee: 51, quality: "good", qualityNote: "C环·水电位" },
        ],
        more: "01-02 现查 10/10，完整清单已逐号定版",
      },
      {
        campId: 42,
        sites: [
          { site: "6、38–39号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "主环" },
          { site: "34–35、37、41、47–48号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "主环" },
        ],
        more: "01-02 现查 10/9，完整清单已逐号定版",
      },
      {
        campId: 43,
        sites: [
          { site: "22、24–25、35号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "标准位" },
          { site: "42、49号", hookup: "无接驳", fee: 31, quality: "good", qualityNote: "标准位" },
          { site: "52、54、56–60号", hookup: "全接驳", fee: 46 },
          { site: "64、66、70号", hookup: "全接驳", fee: 51 },
          { site: "69号", hookup: "全接驳", fee: 56 },
        ],
        more: "01-02 现查 18/17，完整清单已逐号定版",
      },
      {
        campId: 3,
        sites: [
          { site: "5–6、8、10–15号", hookup: "全接驳", fee: 56, quality: "good", qualityNote: "东营地" },
          { site: "21–22号", hookup: "水电", fee: 51, quality: "good", qualityNote: "东营地" },
          { site: "43–44号", hookup: "全接驳", fee: 56, quality: "good", qualityNote: "西营地" },
          { site: "46、72号", hookup: "水电", fee: 51, quality: "good", qualityNote: "西营地" },
          { site: "301–307、311–325号", hookup: "水电", fee: 51, quality: "good", qualityNote: "Elk Plain" },
          { site: "401、404、408–410、412–413、417–418、420–423、425号", hookup: "水电", fee: 51 },
        ],
        more: "01-02 现查 54/51，完整清单已逐号定版",
      },
      { campId: 23, sites: [{ site: "RV 位 89 个可订", hookup: "无接驳", fee: 40 }], more: "RV 位总数 94（另 121 个帐篷-only 位、17 位兼算帐篷+RV；全园 215 个可订位 + 先到先得 Hiker/Biker 位），可订季至 9/27；本周六总可订 205 位（01-02 现查）；6/19–7/1 先到先得" },
      {
        campId: 12,
        sites: [
          { site: "Back In 30A（400环）", hookup: "全接驳", fee: 96, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Pull Thru 30A（300区）", hookup: "全接驳", pad: "仅剩2席", fee: 105, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Pull Thru 30A 铺装（100区）", hookup: "全接驳", fee: 104, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Pull Thru 50/30A 铺装（100区）", hookup: "全接驳", fee: 111, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Back In 30A 高级（200区）", hookup: "全接驳", pad: "仅剩2席", fee: 124, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Back In 50/30A（400环）", hookup: "全接驳", pad: "仅剩1席", fee: 103, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Back In 50/30A 高级（200区）", hookup: "全接驳", pad: "仅剩3席", fee: 131, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Pull Thru 30A 豪华庭院", hookup: "全接驳", pad: "仅剩2席", fee: 153, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Pull Thru 50/30A 豪华庭院", hookup: "全接驳", fee: 157, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Back In 50/30A 豪华庭院", hookup: "全接驳", pad: "仅剩1席", fee: 144, quality: "good", qualityNote: "高级位·带庭院" },
        ],
        more: "01-02 现查 类型数不变（10 类）",
      },
      {
        campId: 2,
        sites: [
          { site: "218号", hookup: "水电", fee: 46, qualityNote: "01-02 现查逐号" },
        ],
        more: "01-02 现查 3/1，完整清单已逐号定版",
      },

    ],
  },
  {
    arrival: "2027-08-28",
    label: "8月28日周六",
    parks: [
      {
        campId: 1,
        sites: [
          { site: "Forest Loop 29、33、42、44、71号", hookup: "水电", fee: 51, quality: "good", qualityNote: "Forest Loop·5分环（水电部分接驳）" },
          { site: "Quarry Pond 302、304–306、308、310、312、314、316–319、321–322、324–327、333、336、357–360号", hookup: "水电", fee: 46 },
        ],
        more: "01-02 现查 35/29，完整清单已逐号定版",
      },
      {
        campId: 2,
        sites: [
          { site: "204、213、230–232、237–240、242–243号", hookup: "水电", fee: 46, qualityNote: "01-02 现查逐号" },
        ],
        more: "01-02 现查 12/11，完整清单已逐号定版",
      },
      {
        campId: 3,
        sites: [
          { site: "1、3、5–15、36、38–40号", hookup: "全接驳", fee: 56, quality: "good", qualityNote: "东营地" },
          { site: "19、21–25、28–29、31号", hookup: "水电", fee: 51, quality: "good", qualityNote: "东营地" },
          { site: "42–44、74、77–78号", hookup: "全接驳", fee: 56, quality: "good", qualityNote: "西营地" },
          { site: "45–47、49–52、70、72号", hookup: "水电", fee: 51, quality: "good", qualityNote: "西营地" },
          { site: "301–307、311–325号", hookup: "水电", fee: 51, quality: "good", qualityNote: "Elk Plain" },
          { site: "401、404、408、410–413、417–418、420–425号", hookup: "水电", fee: 51 },
        ],
        more: "01-02 现查 81/78，完整清单已逐号定版",
      },
      {
        campId: 5,
        sites: [
          { site: "101、109、139、141、150、184、187号", hookup: "水电", fee: 46, quality: "star", qualityNote: "北营地水电位·部分接驳无排污" },
          { site: "105、107–108、110、112、115、119、121–123、125、127、129、131–132、134、136、138、140、142、148、151、153、155、157、159–160、162–164、166、175、177、179、181、183、185–186、188、190–191、193、195、197号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "北营地五星区" },
          { site: "133、165、170、178、180、189号", hookup: "水电", fee: 51, quality: "star", qualityNote: "北营地水电位·部分接驳无排污" },
          { site: "143、145、147、171、173号", hookup: "无接驳", fee: 31, quality: "good", qualityNote: "北营地五星区" },
          { site: "174号", hookup: "水电", fee: 41, quality: "star", qualityNote: "北营地水电位·部分接驳无排污" },
        ],
        more: "01-02 现查 65/63，水电 14 位，完整清单已逐号定版",
      },
      {
        campId: 8,
        sites: [
          { site: "Trailer Loop 18、35号", hookup: "水电", fee: 51 },
        ],
        more: "01-02 现查 3/2，完整清单已逐号定版（仅 Trailer Loop 有位，West Loop 未出现）",
      },
      {
        campId: 9,
        sites: [
          { site: "Loop A 12、14、16号", hookup: "供电", fee: 51, quality: "good", qualityNote: "临海供电位" },
          { site: "Loop A 13号", hookup: "无接驳", fee: 43 },
          { site: "Loop B 21、39–43、62号", hookup: "供电", fee: 46 },
          { site: "Loop B 58号", hookup: "无接驳", fee: 37 },
          { site: "Loop B 60–61、64号", hookup: "供电", fee: 51 },
        ],
        more: "01-02 现查 16/15，完整清单已逐号定版",
      },
      {
        campId: 43,
        sites: [
          { site: "18、20、22、24–25、34–35号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "标准位" },
          { site: "32–33号", hookup: "无接驳", pad: "32、33号双营位，需同订", fee: 43, quality: "good", qualityNote: "标准位" },
          { site: "42、49号", hookup: "无接驳", fee: 31, quality: "good", qualityNote: "标准位" },
          { site: "53–59号", hookup: "全接驳", fee: 46 },
          { site: "64、74、76–77号", hookup: "全接驳", fee: 51 },
          { site: "67号", hookup: "全接驳", fee: 56 },
        ],
        more: "01-02 现查 24/23，完整清单已逐号定版",
      },
      { campId: 23, sites: [{ site: "RV 位 88 个可订", hookup: "无接驳", fee: 40 }], more: "RV 位总数 94（另 121 个帐篷-only 位、17 位兼算帐篷+RV；全园 215 个可订位 + 先到先得 Hiker/Biker 位），可订季至 9/27；本周六总可订 197 位（01-02 现查）；6/19–7/1 先到先得" },

      {
        campId: 26,
        sites: [
          { site: "2、6–9、14–15、29、36–37、60号", hookup: "全接驳", fee: 56 },
          { site: "Left Beach 83、86、89号", hookup: "水电", fee: 51 },
          { site: "Right Beach 69、77号", hookup: "水电", fee: 51 },
        ],
        more: "01-02 现查 20/16，完整清单已逐号定版",
      },
      {
        campId: 27,
        sites: [
          { site: "4、6–10、12–14、16、18、21–22、24、26–27、29、31–32、34–36、38、51–54、58–59号", hookup: "全接驳", fee: 51 },
          { site: "5、28、33号", hookup: "全接驳", fee: 56 },
          { site: "25号", hookup: "全接驳", pad: "25号排水差·pull-through", fee: 51 },
          { site: "39–42、44–46号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "Loop 2 河边区·接驳须逐号核对" },
          { site: "57号", hookup: "全接驳", pad: "57号垫位机动性差", fee: 51 },
        ],
        more: "01-02 现查 42/41，完整清单已逐号定版",
      },
      {
        campId: 28,
        sites: [
          { site: "Upper 19、22、30、33、35、43号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "上环·林间无接驳区" },
          { site: "Upper 29、42号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "上环·林间无接驳区" },
          { site: "Upper 34号", hookup: "无接驳", pad: "34号场地 42×33英尺；仅列帐篷/Van-Camper，订前请与公园确认", fee: 37, quality: "good", qualityNote: "上环·林间无接驳区" },
        ],
        more: "01-02 现查 10/9，完整清单已逐号定版",
      },

      {
        campId: 40,
        sites: [
          { site: "Loop A 1、3、5、7–8、14、20–21、23、26–27号", hookup: "无接驳", fee: 37 },
          { site: "Loop A 4、10–11、13、22、24–25号", hookup: "无接驳", fee: 43 },
          { site: "Loop B 33、37、50号", hookup: "全接驳", fee: 51, quality: "good", qualityNote: "B环·全接驳" },
          { site: "Loop C 64、66、68、70、72、74、76、78、83–85、87、89、91、93–94号", hookup: "水电", fee: 46, quality: "good", qualityNote: "C环·水电位" },
          { site: "Loop C 67、69、71、73、75、79、81、86、88、90号", hookup: "水电", fee: 51, quality: "good", qualityNote: "C环·水电位" },
        ],
        more: "01-02 现查 47/47，完整清单已逐号定版",
      },
      {
        campId: 41,
        sites: [
          { site: "1号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "主营地" },
          { site: "22号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "主营地" },
          { site: "35号", hookup: "水电", fee: 51, quality: "good", qualityNote: "主营地" },
        ],
        more: "01-02 现查 3/3，完整清单已逐号定版",
      },
      {
        campId: 42,
        sites: [
          { site: "17号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "主环" },
          { site: "23、25、27、31–32、34、41、50号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "主环" },
        ],
        more: "01-02 现查 10/9，完整清单已逐号定版",
      },
      {
        campId: 44,
        sites: [
          { site: "Bay Loop 156、164号", hookup: "全接驳", fee: 56 },
          { site: "Cove Loop 72号", hookup: "全接驳", fee: 56 },
          { site: "Dune Loop 88、322号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "Dune环·近游乐场家庭区" },
          { site: "Sage Loop 14号", hookup: "全接驳", fee: 56 },
          { site: "Sage Loop 301、307号", hookup: "无接驳", fee: 43 },
        ],
        more: "01-02 现查 13/8，完整清单已逐号定版",
      },
      {
        campId: 12,
        sites: [
          { site: "Back In 30A（400环） 300、302–305、307、308、406–411、413–423、439–446、448–455号", hookup: "全接驳", fee: 96, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Back In 30A 铺装（100区） 103–107、111、143号", hookup: "全接驳", fee: 100, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Pull Thru 30A（300区） 326–328、330、331、333、334、338、350、351、354–359、371、372、381、382、385–390号", hookup: "全接驳", fee: 102, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Pull Thru 50/30A 373号", hookup: "全接驳", pad: "仅剩1席", fee: 109, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Pull Thru 30A 铺装（100区） 118、122–126、131、132、134号", hookup: "全接驳", fee: 104, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Back In 50/30A 铺装（100区） 101、102、144、145号", hookup: "全接驳", fee: 108, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Pull Thru 50/30A 铺装（100区） 112–114、119–121、128、135–137号", hookup: "全接驳", fee: 111, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Back In 30A 高级（200区） 214、217–220号", hookup: "全接驳", fee: 124, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Back In 50/30A（400环） 412号", hookup: "全接驳", pad: "仅剩1席", fee: 103, quality: "good", qualityNote: "标准全接驳位" },
          { site: "Back In 50/30A 高级（200区） 221–225、227、228号", hookup: "全接驳", fee: 131, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Pull Thru 30A 豪华庭院 202–206、316–318、324、325、380号", hookup: "全接驳", fee: 150, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Pull Thru 50/30A 豪华庭院 210、313、319–323、341、361–363、375、391号", hookup: "全接驳", fee: 157, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Back In 50/30A 豪华庭院 309号", hookup: "全接驳", pad: "仅剩1席", fee: 144, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Pull Thru 50/30A 豪华庭院 狗围栏 208号", hookup: "全接驳", pad: "仅剩1席", fee: 174, quality: "good", qualityNote: "高级位·带庭院" },
          { site: "Pull Thru 50/30A 狗围栏 374号", hookup: "全接驳", pad: "仅剩1席", fee: 128, quality: "good", qualityNote: "标准全接驳位" },
        ],
        more: "01-02 现查 类型数不变（15 类）",
      },

    ],
  },
  {
    arrival: "2027-09-04",
    label: "9月4日周六",
    parks: [
      {
        campId: 1,
        sites: [
          { site: "Quarry Pond 302–304、306、310、312、314、316、318–319、321、331、336、343、349–350、357–360号", hookup: "水电", fee: 46 },
        ],
        more: "01-02 现查 24/20，完整清单已逐号定版",
      },
      {
        campId: 2,
        sites: [
          { site: "230、237–239、243号", hookup: "水电", fee: 46, qualityNote: "01-02 现查逐号" },
        ],
        more: "01-02 现查 6/5，完整清单已逐号定版",
      },
      {
        campId: 3,
        sites: [
          { site: "1、6、8、10–15、19、21–25、27–29、40号", hookup: "全接驳", fee: 56, quality: "good", qualityNote: "Main East" },
          { site: "42–44、46、49–52、69–70、72、74号", hookup: "全接驳", fee: 56, quality: "good", qualityNote: "Main West" },
          { site: "301–307、311–325号", hookup: "水电", fee: 51, quality: "good", qualityNote: "Elk Plain" },
          { site: "401、404、408–413、417–418、420–425号", hookup: "水电", fee: 51, quality: "good", qualityNote: "Rocky Point" },
        ],
      },
      {
        campId: 5,
        sites: [
          { site: "101号", hookup: "水电", fee: 46, quality: "star", qualityNote: "北营地水电位·部分接驳无排污" },
          { site: "105、107–108、110、112、114–115、117、121–123、125、127、129、131–132、134、138、140、142、148、151、155、163–164、166–167、175、177、179、186、188、190–191、193、195、197号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "北营地五星区" },
          { site: "143、147、171、173号", hookup: "无接驳", fee: 31, quality: "good", qualityNote: "北营地五星区" },
        ],
        more: "01-02 现查 44/42，水电 1 位，完整清单已逐号定版",
      },
      {
        campId: 8,
        sites: [
          { site: "Trailer Loop 25号", hookup: "水电", fee: 51 },
        ],
        more: "01-02 现查 1/1，完整清单已逐号定版",
      },
      {
        campId: 9,
        sites: [
          { site: "Loop A 12、15号", hookup: "供电", fee: 51, quality: "good", qualityNote: "临海供电位" },
          { site: "Loop B 58号", hookup: "无接驳", fee: 37 },
        ],
        more: "01-02 现查 3/3，完整清单已逐号定版",
      },

      {
        campId: 27,
        sites: [
          { site: "2、11、33号", hookup: "全接驳", fee: 56 },
          { site: "4、6、9–10、12、23–24、29、36、38、48、53、59号", hookup: "全接驳", fee: 51 },
          { site: "39–46号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "Loop 2 河边区·接驳须逐号核对" },
        ],
        more: "01-02 现查 24/24，完整清单已逐号定版",
      },
      {
        campId: 28,
        sites: [
          { site: "Upper 33号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "上环·林间无接驳区" },
          { site: "Upper 34号", hookup: "无接驳", pad: "34号场地 42×33英尺；仅列帐篷/Van-Camper，订前请与公园确认", fee: 37, quality: "good", qualityNote: "上环·林间无接驳区" },
        ],
        more: "01-02 现查 2/2，完整清单已逐号定版",
      },
      {
        campId: 30,
        sites: [
          { site: "Midway 36–38、53号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "Midway·近 Cascade Lake 游泳区" },
          { site: "Midway 47号", hookup: "无接驳", pad: "45×10英尺；仅列帐篷/Van-Camper，订前请与公园确认", fee: 31, quality: "good", qualityNote: "Midway·近 Cascade Lake 游泳区" },
          { site: "Midway 51、64–65号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "Midway·近 Cascade Lake 游泳区" },
          { site: "Midway 54B号", hookup: "无接驳", fee: 31, quality: "good", qualityNote: "Midway·近 Cascade Lake 游泳区" },
          { site: "Northend 76、87、89、96、104、108–109、111、118号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "Northend·林间私密区" },
        ],
        more: "01-02 现查 18/18，完整清单已逐号定版",
      },
      {
        campId: 40,
        sites: [
          { site: "Loop A 1、3、5、20–21、26–27号", hookup: "无接驳", fee: 37 },
        ],
        more: "01-02 现查 8/7，完整清单已逐号定版",
      },
      {
        campId: 42,
        sites: [
          { site: "5、18–20、23、25、27、31–32、34–35、37、44–45、47–48、50号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "主环" },
          { site: "8、17号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "主环" },
          { site: "21号", hookup: "水电", fee: 51, quality: "good", qualityNote: "主环" },
        ],
        more: "01-02 现查 21/20，完整清单已逐号定版",
      },
      {
        campId: 43,
        sites: [
          { site: "18、22、24–25、34–35号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "标准位" },
          { site: "42、49号", hookup: "无接驳", fee: 31, quality: "good", qualityNote: "标准位" },
          { site: "52–61号", hookup: "全接驳", fee: 46 },
          { site: "76号", hookup: "全接驳", fee: 51 },
        ],
        more: "01-02 现查 20/19，完整清单已逐号定版",
      },
      {
        campId: 44,
        sites: [
          { site: "Bay Loop 147、166号", hookup: "全接驳", fee: 56 },
          { site: "Cove Loop 54、59、69号", hookup: "全接驳", fee: 56 },
          { site: "Dune Loop 91、128、315、319、324号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "Dune环·近游乐场家庭区" },
          { site: "Sage Loop 17、30–31、41、44号", hookup: "全接驳", fee: 56 },
          { site: "Sage Loop 301–302、309–311号", hookup: "无接驳", fee: 43 },
          { site: "Sage Loop 312号", hookup: "无接驳", pad: "30×20英尺", fee: 43 },
        ],
        more: "01-02 现查 28/21，完整清单已逐号定版",
      },
    ],
  },
  {
    arrival: "2027-09-11",
    label: "9月11日周六",
    parks: [
      {
        campId: 1,
        sites: [
          { site: "Forest Loop 1、5–6、8、10–11、13–16、19、23、25、27–30、33–37、41–46、49、54、56–58、61–65、68–70、72–78号", hookup: "水电", fee: 51, quality: "good", qualityNote: "Forest Loop·5分环（水电部分接驳）" },
          { site: "Lower Loop A 80、83、86–88、92、94–96、98–102、107、112、128–129、131–133、135–136、138–140、144–145、227–229号", hookup: "水电", fee: 51 },
          { site: "Lower Loop B 148–149、151–155、157–163、165、167、169–172、174–177、180–183、189、192–195、198–200、202、204–208、210–211、213–217、219–221、223、225号", hookup: "无接驳", fee: 37 },
          { site: "Bowman Bay 281、283号", hookup: "无接驳", fee: 37 },
          { site: "Quarry Pond 302–308、310、312–314、316–319、321–322、324–327、331、333、335–336、339、343、349–350、353–354、357–361号", hookup: "水电", fee: 46 },
        ],
        more: "01-02 现查 176/171，完整清单已逐号定版",
      },
      {
        campId: 2,
        sites: [
          { site: "201、204–206、212–218、220–227、230、232–234、237–240、242–248号", hookup: "水电", fee: 46, qualityNote: "01-02 现查逐号" },
        ],
        more: "01-02 现查 36/34，完整清单已逐号定版",
      },
      {
        campId: 3,
        sites: [
          { site: "1、3、5–15、19、21–29、31、33、35–40号", hookup: "全接驳", fee: 56, quality: "good", qualityNote: "Main East；接驳/费率按环路样例、未逐号核对" },
          { site: "42–47、49–52、69–72、77–78号", hookup: "全接驳", fee: 56, quality: "good", qualityNote: "Main West；接驳/费率按环路样例、未逐号核对" },
          { site: "301–307、311–317、319–320、322–325号", hookup: "水电", fee: 51, quality: "good", qualityNote: "Elk Plain" },
          { site: "401、404、408–413、417–418、420–425号", hookup: "水电", fee: 51, quality: "good", qualityNote: "Rocky Point" },
        ],
      },
      {
        campId: 5,
        sites: [
          { site: "101、103、111、120、135、139、141、144、156、194号", hookup: "水电", fee: 46, quality: "star", qualityNote: "北营地水电位·部分接驳无排污" },
          { site: "105、107–108、110、112、114–115、117、119、121–123、125、127、129、131–132、134、136、138、140、142、148、151、153、155、157、159–160、162–164、166–167、175、179、181、183、185–186、188、190–191、193、195、197号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "北营地五星区" },
          { site: "143、145、147、171号", hookup: "无接驳", fee: 31, quality: "good", qualityNote: "北营地五星区" },
        ],
        more: "01-02 现查 62/60，水电 10 位，完整清单已逐号定版",
      },
      {
        campId: 8,
        sites: [
          { site: "Trailer Loop 4–6、9–10、13、15–17号", hookup: "全接驳", fee: 56 },
          { site: "Trailer Loop 18–20、22–26、28–34号", hookup: "水电", fee: 51 },
        ],
        more: "01-02 现查 24/24，完整清单已逐号定版",
      },
      {
        campId: 9,
        sites: [
          { site: "Loop A 2–3、5–7、9–12、14–16号", hookup: "供电", fee: 51, quality: "good", qualityNote: "临海供电位" },
          { site: "Loop A 4、13号", hookup: "无接驳", fee: 43 },
          { site: "Loop B 18–19、35、38–40、43、62–63号", hookup: "供电", fee: 46 },
          { site: "Loop B 58号", hookup: "无接驳", fee: 37 },
          { site: "Loop B 61、64号", hookup: "供电", fee: 51 },
        ],
        more: "01-02 现查 27/26，完整清单已逐号定版",
      },
      {
        campId: 16,
        sites: [
          { site: "Loop B 81、87号", hookup: "水电", fee: 51, quality: "good", qualityNote: "B区·部分接驳" },
          { site: "Loop C 168号", hookup: "无接驳", fee: 43 },
        ],
        more: "01-02 现查 3/3，完整清单已逐号定版",
      },
      {
        campId: 26,
        sites: [
          { site: "1–13、15–18、21–24、29、31–39、41、45–48、51–57、59号", hookup: "全接驳", fee: 56 },
          { site: "Left Beach 86、88、93–95、99、101–103、107–108号", hookup: "水电", fee: 51 },
          { site: "Left Beach 106号", hookup: "无接驳", fee: 43 },
          { site: "Right Beach 64、66–67、69–71、76号", hookup: "水电", fee: 51 },
        ],
        more: "01-02 现查 68/63，完整清单已逐号定版",
      },
      {
        campId: 27,
        sites: [
          { site: "2、5、11、28、33号", hookup: "全接驳", fee: 56 },
          { site: "4、6–7、9、14、16、18、21–24、27、29、31–32、34–38、47–50、53、58–59号", hookup: "全接驳", fee: 51 },
          { site: "39–46号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "Loop 2 河边区·接驳须逐号核对" },
          { site: "57号", hookup: "全接驳", pad: "57号垫位机动性差", fee: 51 },
        ],
        more: "01-02 现查 42/41，完整清单已逐号定版",
      },
      {
        campId: 28,
        sites: [
          { site: "Lower 76、83、87、107–108号", hookup: "无接驳", fee: 43 },
          { site: "Upper 29、42、44号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "上环·林间无接驳区" },
          { site: "Upper 30、33、35、37、40、43号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "上环·林间无接驳区" },
          { site: "Upper 34号", hookup: "无接驳", pad: "34号场地 42×33英尺；仅列帐篷/Van-Camper，订前请与公园确认", fee: 37, quality: "good", qualityNote: "上环·林间无接驳区" },
        ],
        more: "01-02 现查 17/15，完整清单已逐号定版",
      },
      {
        campId: 30,
        sites: [
          { site: "Midway 18–22、31、36–39、53、56–57、60、66号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "Midway·近 Cascade Lake 游泳区" },
          { site: "Midway 47号", hookup: "无接驳", pad: "45×10英尺；仅列帐篷/Van-Camper，订前请与公园确认", fee: 31, quality: "good", qualityNote: "Midway·近 Cascade Lake 游泳区" },
          { site: "Midway 51、59、64–65号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "Midway·近 Cascade Lake 游泳区" },
          { site: "Midway 54B号", hookup: "无接驳", fee: 31, quality: "good", qualityNote: "Midway·近 Cascade Lake 游泳区" },
          { site: "Northend 76、78、87、89、92、95–96、100、102、104、106–109、111、114、118号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "Northend·林间私密区" },
          { site: "Northend 94号", hookup: "无接驳", pad: "仅列帐篷/Van-Camper，订前请与公园确认", fee: 43, quality: "good", qualityNote: "Northend·林间私密区" },
        ],
        more: "01-02 现查 40/39，完整清单已逐号定版",
      },
      {
        campId: 40,
        sites: [
          { site: "Loop A 1、3、5、7–8、14、20–21、23、26–27号", hookup: "无接驳", fee: 37 },
          { site: "Loop A 2、15号", hookup: "无接驳", fee: 43 },
          { site: "Loop B 34、55号", hookup: "全接驳", fee: 51, quality: "good", qualityNote: "B环·全接驳" },
          { site: "Loop C 60–61、63–64、66、68、70、72、74、76、78、80、83–85、87、89、91、93–94号", hookup: "水电", fee: 46, quality: "good", qualityNote: "C环·水电位" },
          { site: "Loop C 67、69、71、79、82、86、88、90号", hookup: "水电", fee: 51, quality: "good", qualityNote: "C环·水电位" },
        ],
        more: "01-02 现查 44/43，完整清单已逐号定版",
      },
      {
        campId: 41,
        sites: [
          { site: "1–6、11号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "主营地" },
        ],
        more: "01-02 现查 7/7，完整清单已逐号定版",
      },
      {
        campId: 42,
        sites: [
          { site: "2、5、15、19–20、23、29、31–32、34–35、37、41、44–48、50号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "主环" },
          { site: "8、17、33、36、38、43号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "主环" },
          { site: "21号", hookup: "水电", fee: 51, quality: "good", qualityNote: "主环" },
        ],
        more: "01-02 现查 27/26，完整清单已逐号定版",
      },
      {
        campId: 43,
        sites: [
          { site: "18、20、22、24–25、34–35号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "标准位" },
          { site: "30–31号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "标准位" },
          { site: "32–33号", hookup: "无接驳", pad: "32、33号双营位，需同订", fee: 43, quality: "good", qualityNote: "标准位" },
          { site: "42、49号", hookup: "无接驳", fee: 31, quality: "good", qualityNote: "标准位" },
          { site: "52–61号", hookup: "全接驳", fee: 46 },
          { site: "64、66、71–74、76–77号", hookup: "全接驳", fee: 51 },
          { site: "67–69号", hookup: "全接驳", fee: 56 },
        ],
        more: "01-02 现查 35/34，完整清单已逐号定版",
      },
      {
        campId: 44,
        sites: [
          { site: "Bay Loop 132–133、135–136号", hookup: "全接驳", fee: 56 },
          { site: "Cove Loop 51、72、75、77、79–80号", hookup: "全接驳", fee: 56 },
          { site: "Dune Loop 82、313–316、318–322、324号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "Dune环·近游乐场家庭区" },
          { site: "Sage Loop 1–5、15–17、50号", hookup: "全接驳", fee: 56 },
          { site: "Sage Loop 302、304–305、307–311号", hookup: "无接驳", fee: 43 },
          { site: "Sage Loop 312号", hookup: "无接驳", pad: "30×20英尺", fee: 43 },
        ],
        more: "01-02 现查 43/39，完整清单已逐号定版（ADA-only Sage 303、Dune 110/323、Cove 78 未列）",
      },
    ],
  },
  {
    arrival: "2027-09-18",
    label: "9月18日周六",
    parks: [
      {
        campId: 1,
        sites: [
          { site: "Forest Loop 1、5–6、8–16、21、23、25、27–29、33–53、57–58、61–64、68–78号", hookup: "水电", fee: 51, quality: "good", qualityNote: "Forest Loop·5分环（水电部分接驳）" },
          { site: "Lower Loop A 80–83、85–88、92–104、107–108、112–115、119–125、128–136、138–139、144–145、227–229号", hookup: "水电", fee: 51 },
          { site: "Lower Loop B 148–149、151–155、157–172、174–184、186、189–200、202–208、210–211、213–217、219–223、225号", hookup: "无接驳", fee: 37 },
          { site: "Quarry Pond 302–308、310、312–314、316–319、321–322、324–327、331、333、335–336、339、343、349–350、353–354、357–361号", hookup: "水电", fee: 46 },
        ],
        more: "01-02 现查 215/209，完整清单已逐号定版",
      },
      {
        campId: 2,
        sites: [
          { site: "205–208、212–218、221–222、224–227、230–231、237–246、248号", hookup: "水电", fee: 46, qualityNote: "01-02 现查逐号" },
        ],
        more: "01-02 现查 31/30，完整清单已逐号定版",
      },
      {
        campId: 5,
        sites: [
          { site: "101、103–104、106、109、111、113、120、124、135、137、141、144、150、152、156、158、168、182、184号", hookup: "水电", fee: 46, quality: "star", qualityNote: "北营地水电位·部分接驳无排污" },
          { site: "105、107–108、110、112、114–115、117、119、121–123、125、127、129、131–132、134、136、138、140、142、148、151、153、155、157、159–160、162–164、166–167、175、177、179、181、183、185–186、188、190–191、193、195、197号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "北营地五星区" },
          { site: "130、133、165、170、189号", hookup: "水电", fee: 51, quality: "star", qualityNote: "北营地水电位·部分接驳无排污" },
          { site: "143、145、147、171、173号", hookup: "无接驳", fee: 31, quality: "good", qualityNote: "北营地五星区" },
        ],
        more: "01-02 现查 79/77，水电 25 位，完整清单已逐号定版（非计划周末、只列不订）",
      },
      {
        campId: 8,
        sites: [
          { site: "Trailer Loop 6–7、9、11–14、16–17号", hookup: "全接驳", fee: 56 },
          { site: "Trailer Loop 18–20、22–35号", hookup: "水电", fee: 51 },
        ],
        more: "01-02 现查 27/26，完整清单已逐号定版（Trailer Loop；West Loop 至 9/14、Beach Loop 至 9/30）",
      },
      {
        campId: 9,
        sites: [
          { site: "Loop A 3、5–6、10–12、14–16号", hookup: "供电", fee: 51, quality: "good", qualityNote: "临海供电位" },
          { site: "Loop A 4、13号", hookup: "无接驳", fee: 43 },
          { site: "Loop B 17–20、22、24、31、35–40、43、59、62–63号", hookup: "供电", fee: 46 },
          { site: "Loop B 58号", hookup: "无接驳", fee: 37 },
          { site: "Loop B 60–61、64号", hookup: "供电", fee: 51 },
        ],
        more: "01-02 现查 34/32，完整清单已逐号定版",
      },
      {
        campId: 16,
        sites: [
          { site: "Loop B 92、94号", hookup: "无接驳", fee: 43 },
          { site: "Loop C 121–129、131–142、148–152、155、160、169号", hookup: "无接驳", fee: 43 },
        ],
        more: "01-02 现查 31/31，完整清单已逐号定版",
      },

      {
        campId: 26,
        sites: [
          { site: "1–5、9–10、14–19、21–24、31–33、35–38、45–46、48–50、59号", hookup: "全接驳", fee: 56 },
          { site: "Left Beach 86、88、95、97–98、100–104、107号", hookup: "水电", fee: 51 },
          { site: "Left Beach 106号", hookup: "无接驳", fee: 43 },
          { site: "Right Beach 66–67、70–71、73、78号", hookup: "水电", fee: 51 },
        ],
        more: "01-02 现查 52/48，完整清单已逐号定版",
      },
      {
        campId: 27,
        sites: [
          { site: "2、5、11、28、33、56号", hookup: "全接驳", fee: 56 },
          { site: "3–4、6、9、12、14、16、18、29、31–32、34–38、47–53、59号", hookup: "全接驳", fee: 51 },
          { site: "25号", hookup: "全接驳", pad: "25号排水差·pull-through", fee: 51 },
          { site: "39–46号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "Loop 2 河边区·接驳须逐号核对" },
          { site: "57号", hookup: "全接驳", pad: "57号垫位机动性差", fee: 51 },
        ],
        more: "01-02 现查 40/40，完整清单已逐号定版",
      },
      {
        campId: 28,
        sites: [
          { site: "Lower 58、61、67、78–79、106、109号", hookup: "无接驳", fee: 43 },
          { site: "Upper 19、22、24、30、33、35、37、40、43号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "上环·林间无接驳区" },
          { site: "Upper 29、42、44号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "上环·林间无接驳区" },
          { site: "Upper 34号", hookup: "无接驳", pad: "34号场地 42×33英尺；仅列帐篷/Van-Camper，订前请与公园确认", fee: 37, quality: "good", qualityNote: "上环·林间无接驳区" },
        ],
        more: "01-02 现查 21/20，完整清单已逐号定版",
      },
      {
        campId: 30,
        sites: [
          { site: "Midway 18–22、36、39、53、56–57、60、66号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "Midway·近 Cascade Lake 游泳区" },
          { site: "Midway 47号", hookup: "无接驳", pad: "45×10英尺；仅列帐篷/Van-Camper，订前请与公园确认", fee: 31, quality: "good", qualityNote: "Midway·近 Cascade Lake 游泳区" },
          { site: "Midway 51、59、64–65号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "Midway·近 Cascade Lake 游泳区" },
          { site: "Midway 54B号", hookup: "无接驳", fee: 31, quality: "good", qualityNote: "Midway·近 Cascade Lake 游泳区" },
          { site: "Northend 76、78、87–89、92、95–96、100、102、104、106–109、111、114、118号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "Northend·林间私密区" },
          { site: "Northend 94号", hookup: "无接驳", pad: "仅列帐篷/Van-Camper，订前请与公园确认", fee: 43, quality: "good", qualityNote: "Northend·林间私密区" },
        ],
        more: "01-02 现查 38/37，完整清单已逐号定版（北营地整环 19 位今日新出、疑系统新放/季期更新；Southend 12 号 ADA-only 未列）",
      },
      {
        campId: 40,
        sites: [
          { site: "Loop A 1、3、5、7–8、14、18–21、23、26–27号", hookup: "无接驳", fee: 37 },
          { site: "Loop A 2、4、6、10–11、13、15–16、22、24–25号", hookup: "无接驳", fee: 43 },
          { site: "Loop B 37、42、48、50、53号", hookup: "全接驳", fee: 51, quality: "good", qualityNote: "B环·全接驳" },
          { site: "Loop C 60–62、64、66、68、70、72、74、76–78、83–85、87、89、91、93–94号", hookup: "水电", fee: 46, quality: "good", qualityNote: "C环·水电位" },
          { site: "Loop C 69、71、79、81、86、88、90、92号", hookup: "水电", fee: 51, quality: "good", qualityNote: "C环·水电位" },
        ],
        more: "01-02 现查 58/57，完整清单已逐号定版",
      },
      {
        campId: 41,
        sites: [
          { site: "1–7、10、23号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "主营地" },
          { site: "22号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "主营地" },
          { site: "31号", hookup: "水电", fee: 51, quality: "good", qualityNote: "主营地" },
        ],
        more: "01-02 现查 11/11，完整清单已逐号定版",
      },
      {
        campId: 42,
        sites: [
          { site: "2–3、5、15–16、18–20、23、25、27、29、31–32、34–35、37、40–42、44–45、47–48、50号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "主环" },
          { site: "8、17、33、36、38–39、43号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "主环" },
        ],
        more: "01-02 现查 33/32，完整清单已逐号定版（7 号 ADA-only 未列）",
      },
      {
        campId: 43,
        sites: [
          { site: "18、20、22、24–25、34–35号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "标准位" },
          { site: "30–31号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "标准位" },
          { site: "32–33号", hookup: "无接驳", pad: "32、33号双营位，需同订", fee: 43, quality: "good", qualityNote: "标准位" },
          { site: "42、49号", hookup: "无接驳", fee: 31, quality: "good", qualityNote: "标准位" },
          { site: "52–62号", hookup: "全接驳", fee: 46 },
          { site: "64、66、70、72、74、76–77号", hookup: "全接驳", fee: 51 },
          { site: "67–68号", hookup: "全接驳", fee: 56 },
        ],
        more: "01-02 现查 34/33，完整清单已逐号定版（季外，系统显示 Available）",
      },
      {
        campId: 44,
        sites: [
          { site: "Bay Loop 133–134、136、138–142、151、159、161–163、166号", hookup: "全接驳", fee: 56 },
          { site: "Cove Loop 56、61–62号", hookup: "全接驳", fee: 56 },
          { site: "Dune Loop 81–82、90、92–93、99、130、313–322、324号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "Dune环·近游乐场家庭区" },
          { site: "Sage Loop 1–10、31–34、38号", hookup: "全接驳", fee: 56 },
          { site: "Sage Loop 302、304–306、308–311号", hookup: "无接驳", fee: 43 },
          { site: "Sage Loop 312号", hookup: "无接驳", pad: "30×20英尺", fee: 43 },
        ],
        more: "01-02 现查 66/59，完整清单已逐号定版",
      },
    ],
  },
  {
    arrival: "2027-09-25",
    label: "9月25日周六",
    parks: [
      {
        campId: 1,
        sites: [
          { site: "Forest Loop 1、5–6、8–16、19、21、23、25–30、33–42、44–59、61–65、68–78号", hookup: "水电", fee: 51, quality: "good", qualityNote: "Forest Loop·5分环（水电部分接驳）" },
          { site: "Lower Loop A 80–81、83、85–88、91–104、107–116、118–123、125–126、128–136、138、140、144–145、226–229号", hookup: "水电", fee: 51 },
          { site: "Lower Loop B 146、148–149、151–155、157–172、174–184、186、188–190、192–200、202–208、210–211、213–217、219–223、225号", hookup: "无接驳", fee: 37 },
          { site: "Bowman Bay 275号", hookup: "无接驳", fee: 37 },
          { site: "Quarry Pond 302–308、310、312–314、316–319、321、325、331、335–336、339、343、349–350、353–354、357–361号", hookup: "水电", fee: 46 },
        ],
        more: "01-02 现查 225/219，完整清单已逐号定版",
      },
      {
        campId: 2,
        sites: [
          { site: "201–202、204–208、212–218、220–227、230–232、234、237–241、243–246、248号", hookup: "水电", fee: 46, qualityNote: "01-02 现查逐号" },
        ],
        more: "01-02 现查 38/36，完整清单已逐号定版",
      },
      {
        campId: 5,
        sites: [
          { site: "101、103–104、106、109、111、113、120、126、141、144、150、152、168、184、194、196号", hookup: "水电", fee: 46, quality: "star", qualityNote: "北营地水电位·部分接驳无排污" },
          { site: "105、107–108、110、112、114–115、117、119、121–123、125、127、129、131–132、134、136、138、140、142、148、151、153、155、157、159–160、162–164、166–167、175、177、179、181、183、185–186、188、190–191、193、195、197号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "北营地五星区" },
          { site: "143、145、147、171、173号", hookup: "无接驳", fee: 31, quality: "good", qualityNote: "北营地五星区" },
          { site: "154、165、189、192号", hookup: "水电", fee: 51, quality: "star", qualityNote: "北营地水电位·部分接驳无排污" },
          { site: "174号", hookup: "水电", fee: 41, quality: "star", qualityNote: "北营地水电位·部分接驳无排污" },
        ],
        more: "01-02 现查 76/74，水电 22 位，完整清单已逐号定版",
      },
      {
        campId: 8,
        sites: [
          { site: "Trailer Loop 3–7、9–17号", hookup: "全接驳", fee: 56 },
          { site: "Trailer Loop 18–20、22–35号", hookup: "水电", fee: 51 },
        ],
        more: "01-02 现查 32/31，完整清单已逐号定版（Trailer Loop；West Loop 至 9/14、Beach Loop 至 9/30）",
      },
      {
        campId: 9,
        sites: [
          { site: "Loop A 2–3、5–7、9–12、14号", hookup: "供电", fee: 51, quality: "good", qualityNote: "临海供电位" },
          { site: "Loop A 4、13号", hookup: "无接驳", fee: 43 },
          { site: "Loop B 18–24、34–43、59、62–63号", hookup: "供电", fee: 46 },
          { site: "Loop B 58号", hookup: "无接驳", fee: 37 },
          { site: "Loop B 60–61、64号", hookup: "供电", fee: 51 },
        ],
        more: "01-02 现查 37/36，完整清单已逐号定版（A1 号 ADA-only 未列）",
      },
      {
        campId: 16,
        sites: [
          { site: "Loop A 5–6、41、46、58号", hookup: "全接驳", fee: 56 },
          { site: "Loop B 70、73号", hookup: "水电", fee: 51, quality: "good", qualityNote: "B区·部分接驳" },
          { site: "Loop B 92–96、100、112–120号", hookup: "无接驳", fee: 43 },
          { site: "Loop C 121–129、131–140、150–155、159–160、171–173、177–180号", hookup: "无接驳", fee: 43 },
        ],
        more: "01-02 现查 57/56，完整清单已逐号定版",
      },
      {
        campId: 25,
        sites: [
          { site: "Upper Forest 51–52、54–58、60、62、65–68、70–77号", hookup: "无接驳", fee: 37 },
          { site: "Upper Forest 53号", hookup: "水电", fee: 41, qualityNote: "Upper Forest·水电位" },
        ],
        more: "01-02 现查 23/22，完整清单已逐号定版（Upper 63 号 ADA-only 未列）",
      },
      {
        campId: 26,
        sites: [
          { site: "1–24、29、31–39、41–42、45–47、49–58、60号", hookup: "全接驳", fee: 56 },
          { site: "Left Beach 82、86、88–95、107–108号", hookup: "水电", fee: 51 },
          { site: "Right Beach 64–65、70、76–77号", hookup: "水电", fee: 51 },
        ],
        more: "01-02 现查 72/67，完整清单已逐号定版",
      },
      {
        campId: 27,
        sites: [
          { site: "2、11、28、33、56号", hookup: "全接驳", fee: 56 },
          { site: "3–4、6、8–9、12、14、16、18、21–24、26–27、29、31–32、34–38、47–48、50、52–53、58–59号", hookup: "全接驳", fee: 51 },
          { site: "25号", hookup: "全接驳", pad: "25号排水差·pull-through", fee: 51 },
          { site: "39–46号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "Loop 2 河边区·接驳须逐号核对" },
          { site: "57号", hookup: "全接驳", pad: "57号垫位机动性差", fee: 51 },
        ],
        more: "01-02 现查 46/45，完整清单已逐号定版（55 号 ADA-only 未列）",
      },
      {
        campId: 28,
        sites: [
          { site: "Lower 50、53–59、61、63、66–68、74、78、80、82–83、87–88、90–91、93–94、97、99–100、104–107、110、114号", hookup: "无接驳", fee: 43 },
          { site: "Lower 81号", hookup: "全接驳", fee: 51, quality: "good", qualityNote: "下环·全接驳临海区" },
          { site: "Upper 19、22、24、30、33、35、37、40、43号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "上环·林间无接驳区" },
          { site: "Upper 29、42、44号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "上环·林间无接驳区" },
          { site: "Upper 34号", hookup: "无接驳", pad: "34号场地 42×33英尺；仅列帐篷/Van-Camper，订前请与公园确认", fee: 37, quality: "good", qualityNote: "上环·林间无接驳区" },
        ],
        more: "01-02 现查 48/47，完整清单已逐号定版（Lower 84 号 ADA-only 未列）",
      },
      {
        campId: 30,
        sites: [
          { site: "Midway 18–19、36–39、53、56–57、60、66号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "Midway·近 Cascade Lake 游泳区" },
          { site: "Midway 47号", hookup: "无接驳", pad: "45×10英尺；仅列帐篷/Van-Camper，订前请与公园确认", fee: 31, quality: "good", qualityNote: "Midway·近 Cascade Lake 游泳区" },
          { site: "Midway 51、59、64–65号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "Midway·近 Cascade Lake 游泳区" },
          { site: "Midway 54B号", hookup: "无接驳", fee: 31, quality: "good", qualityNote: "Midway·近 Cascade Lake 游泳区" },
          { site: "Mountain Lake 136号", hookup: "无接驳", fee: 37 },
          { site: "Northend 76、78、87–89、92、95–96、100、102、104、106–109、111、114、118号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "Northend·林间私密区" },
          { site: "Northend 94号", hookup: "无接驳", pad: "仅列帐篷/Van-Camper，订前请与公园确认", fee: 43, quality: "good", qualityNote: "Northend·林间私密区" },
        ],
        more: "01-02 现查 38/37，完整清单已逐号定版（北营地整环 19 位今日新出、疑系统新放/季期更新；Southend 12 号 ADA-only 未列）",
      },
      {
        campId: 40,
        sites: [
          { site: "Loop A 1、3、5、7–8、14、17–21、23、26–27号", hookup: "无接驳", fee: 37 },
          { site: "Loop A 2、4、6、9–13、15–16、22、24–25号", hookup: "无接驳", fee: 43 },
          { site: "Loop B 28–34、37–39、42、44、46、48、50、57–58号", hookup: "全接驳", fee: 51, quality: "good", qualityNote: "B环·全接驳" },
          { site: "Loop B 41号", hookup: "全接驳", fee: 56, quality: "good", qualityNote: "B环·全接驳" },
          { site: "Loop C 60–66、68、70、72、74、76–78、80、83–85、87、89、91、93–94号", hookup: "水电", fee: 46, quality: "good", qualityNote: "C环·水电位" },
          { site: "Loop C 67、69、71、73、75、79、81、86号", hookup: "水电", fee: 51, quality: "good", qualityNote: "C环·水电位" },
        ],
        more: "01-02 现查 77/76，完整清单已逐号定版",
      },
      {
        campId: 41,
        sites: [
          { site: "2–10、13–14、23–24号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "主营地" },
          { site: "22号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "主营地" },
          { site: "26–31号", hookup: "水电", fee: 51, quality: "good", qualityNote: "主营地" },
        ],
        more: "01-02 现查 20/20，完整清单已逐号定版",
      },
      {
        campId: 42,
        sites: [
          { site: "2、5、15–16、18–20、23–29、31–32、34–35、37、40–41、44–48、50号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "主环" },
          { site: "6、8、17、33、36、38–39、43号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "主环" },
          { site: "21号", hookup: "水电", fee: 51, quality: "good", qualityNote: "主环" },
        ],
        more: "01-02 现查 37/36，完整清单已逐号定版",
      },
      {
        campId: 43,
        sites: [
          { site: "18、20、22、24–25、34–35号", hookup: "无接驳", fee: 37, quality: "good", qualityNote: "标准位" },
          { site: "30–31号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "标准位" },
          { site: "32–33号", hookup: "无接驳", pad: "32、33号双营位，需同订", fee: 43, quality: "good", qualityNote: "标准位" },
          { site: "42、49号", hookup: "无接驳", fee: 31, quality: "good", qualityNote: "标准位" },
          { site: "52–62号", hookup: "全接驳", fee: 46 },
          { site: "66、70–74、76–77号", hookup: "全接驳", fee: 51 },
          { site: "67–69号", hookup: "全接驳", fee: 56 },
        ],
        more: "01-02 现查 36/35，完整清单已逐号定版（季外，系统显示 Available；65 号 ADA-only 未列）",
      },
      {
        campId: 44,
        sites: [
          { site: "Bay Loop 132–133、135–143、145–147、151、155–156、159、161–163、165–166号", hookup: "全接驳", fee: 56 },
          { site: "Cove Loop 51–56、59、61–62、64、67–70、72–74、77、79–80号", hookup: "全接驳", fee: 56 },
          { site: "Dune Loop 81–86、88–95、97–100、103–109、118、120–123、128–130、313–322、324–326号", hookup: "无接驳", fee: 43, quality: "good", qualityNote: "Dune环·近游乐场家庭区" },
          { site: "Sage Loop 12、16–18、21–33、46、48–49号", hookup: "全接驳", fee: 56 },
          { site: "Sage Loop 304–311号", hookup: "无接驳", fee: 43 },
          { site: "Sage Loop 312号", hookup: "无接驳", pad: "30×20英尺", fee: 43 },
        ],
        more: "01-02 现查 127/118，完整清单已逐号定版",
      },
    ],
  },
];

/** 华盛顿州立公园周末窗口已全部开放（9/25 于 2026-12-26 开窗、12-27 首查入站） */
export type UpcomingWeekend = {
  /** 入住日，周六，YYYY-MM-DD */
  arrival: string;
  label: string;
  /** 放号窗口开放日 YYYY-MM-DD */
  opensOn: string;
  opensLabel: string;
};

export const UPCOMING_WEEKENDS: UpcomingWeekend[] = [];

/** 还在盯着的营地：窗口未开，或该周末订满等退订 */
export type WatchingPark = {
  campId: number;
  reason: string;
  checkNote: string;
  /** 订满的周末（空 = 整个窗口未开） */
  soldOutWeekends?: string[];
};

export const WATCHING_PARKS: WatchingPark[] = [
  {
    campId: 14,
    reason: "俄勒冈 6 个月窗口未开",
    checkNote: "2026-11-23 ReserveAmerica 活查：南环 L/M/N/O 在窗口内可订（2027-05-22–23 大批位“Book now”，无关闭警报；承包商“已完工”说法得支撑）；6/19–8/21 尚未放号（6/19 → 12-19）；6 个月滚动（自然月到日，每日早 6 点上线）：6/19→2026-12-19、7/3→2027-01-03、8/7→2027-02-07、9/4→2027-03-04 起滚动开放 2026-12-07 复查：网页/官方路无新评价；ReserveAmerica 总数 520 与站上 518 差 2、下轮核实。 2026-12-08 复查：网页/官方路无新评价；ReserveAmerica 520 vs 站上 518 仍未核实（RA 页为 JS 壳、无计数；“518”已确认为 TheDyrt 区域列表的营位数，营地页与 rvparks.us 均写 476 个营位——营位数本身亦存 518 vs 476 差异）。 2026-12-09 复查：新评价已加入详情（Ursula，Dec 7，4★，Loop G Site 258；TheDyrt 计数 158→160，站上 reviewCount 已同步为 160）；ReserveAmerica 520 vs 站上 518 仍未核实（RA 页为 JS 壳、无计数；“518”已确认为 TheDyrt 区域列表的营位数，营地页与 rvparks.us 均写 476 个营位——营位数本身亦存 518 vs 476 差异）。 2026-12-10 复查：网页/官方路本轮无新评价；ReserveAmerica 520 vs 站上 518 仍未核实。 2026-12-11 复查：网页/官方路本轮无新评价；TheDyrt 160（最新 Ursula Dec 7, 2026，已入站；第 2 个 +1 仍未定位）；ReserveAmerica 520 vs 站上 518 仍未核实。 2026-12-12 复查：网页/官方路本轮无新评价；TheDyrt 160（Ursula Dec 7 已入站；第 2 个 +1 仍未定位）；ReserveAmerica 520 vs 站上 518 仍未核实（本轮直读 403、需浏览器任务直读）。 2026-12-13 复查：本轮无新评价；TheDyrt 160（Ursula Dec 7 仍在列表；第 2 个 +1 仍未定位）；ReserveAmerica 520 vs 站上 518 本轮页面可达但文本抽取无计数，仍需浏览器任务直读。 2026-12-14 复查：本轮无新评价；TheDyrt 160（Ursula Dec 7 仍在列表；第 2 个 +1 仍未定位）；ReserveAmerica 520 vs 站上 518 仍需浏览器直读。 2026-12-15 复查：本轮无新评价；TheDyrt 160（Ursula Dec 7 仍在列表；第 2 个 +1 仍未定位）；ReserveAmerica 520 vs 站上 518 仍需浏览器直读。 2026-12-16 复查：本轮无新评价；TheDyrt 160（Ursula Dec 7 仍在列表；第 2 个 +1 仍未定位）；ReserveAmerica 520 vs 站上 518 仍需浏览器直读。 2026-12-17 复查：本轮无新评价；TheDyrt 160（Ursula Dec 7 仍在列表；第 2 个 +1 仍未定位）；ReserveAmerica 520 vs 站上 518 仍需浏览器直读。 2026-12-18 复查：本轮无新评价；TheDyrt 160（Ursula Dec 7 仍在；RA 520 vs 518 仍需浏览器直读）。 2026-12-19 复查：6/19 未开窗（ReserveAmerica 提示 2026-12-19 再来，美西 12-19 06:00 后开）；本轮无新评价；TheDyrt 160。 2026-12-20 复查：6/19 首查 ALL 307/非 ADA 271（标准类 268，含 cabin/yurt/group/picnic/mooring 口径）。本轮无新评价；TheDyrt 160。 2026-12-21 复查：6/19 现 ALL 301/非 ADA 265（−6）；6/20 首查 370/331。本轮无新评价。 2026-12-22 复查：6/19 现 ALL 295/非 ADA 260；6/20 现 366/327；6/21 首查 14/14（仅 Yurt/Cabin/Group 类，标准位未放出）。本轮无新评价。 2026-12-23 复查：6/19 现 ALL 292/非 ADA 258；6/20 现 366/328；6/21 现 396/356（标准位已放出）；6/22 首查 394/353。本轮无新评价。 2026-12-24 复查：6/19 现 ALL 289/非 ADA 255；6/20 现 364/326；6/21 现 393/353；6/22 现 393/352；6/23 首查 405/364；新博客 rv-guy Dec 23 价格指南（非评价，入站待裁）。本轮无新评价。 2026-12-25 复查：6/19 现 ALL 285/非 ADA 251；6/20 现 364/326；6/21 现 392/352；6/22 现 392/351；6/23 现 403/362；6/24 首查 400/359。本轮无新评价。 2026-12-26 复查：6/19 现 ALL 280/非 ADA 246；6/20 现 361/323；6/21 现 390/350；6/22 现 391/350；6/23 现 401/360；6/24 现 398/357；6/25 首查 392/350。本轮无新评价。 2026-12-27 复查：6/19 现 ALL 276/非 ADA 242；6/20 现 359/321；6/21 现 386/346；6/22 现 387/346；6/23 现 397/356；6/24 现 389/348；6/25 现 382/340；6/26 首查 366/326。本轮无新评价。 2026-12-28 复查（ALL/非 ADA）：6/19 272/238、6/20 357/319、6/21 382/342、6/22 384/343、6/23 393/352、6/24 389/348、6/25 379/337、6/26 359/319。本轮无新评价。 2026-12-29 复查（ALL/非 ADA）：6/19 270/236、6/20 356/318、6/21 381/341、6/22 378/337、6/23 385/344、6/24 371/330、6/25 364/322、6/26 342/302、6/27 338/298（首查/新放）。TheDyrt 新评价（Ian L.，Dec 28，160→161）已入详情。 2026-12-30 复查（ALL/非 ADA）：6/19 260/226、6/20 348/311、6/21 376/337、6/22 375/335、6/23 382/342、6/24 365/324、6/25 357/315、6/26 334/294、6/27 330/290、6/28 334/297（首查/新放）。本轮无新评价。 2026-12-31 复查（ALL/非 ADA）：6/19 258/224、6/20 346/309、6/21 374/336、6/22 374/335、6/23 381/342、6/24 364/324、6/25 352/311、6/26 328/289、6/27 324/285、6/28 327/291、6/29 326/290（首查/新放）。本轮无新评价。 2027-01-01 复查（ALL/非 ADA）：6/19 242/208、6/20 338/301、6/21 366/328、6/22 371/332、6/23 379/340、6/24 363/323、6/25 344/303、6/26 317/278、6/27 313/275、6/28 322/287、6/29 323/288、6/30 249/217（正式入表）。新评价 1 条：TheDyrt Lala B. 2026-12-31（活动多、步道骑行方便、近海滩、浴室干净有淋浴、适合家庭宠物）。 2027-01-02 复查（ALL/非 ADA）：6/19 234/200、6/20 327/290、6/21 356/318、6/22 363/324、6/23 373/334、6/24 357/317、6/25 337/296、6/26 310/271、6/27 308/270、6/28 313/278、6/29 315/280、6/30 234/203、7/1 188/158（今晨放号首查入表）。本轮无新评价。",
  },
  {
    campId: 31,
    reason: "俄勒冈 6 个月窗口未开",
    checkNote: "6 个月滚动（自然月到日，每日早 6 点上线）：6/19→2026-12-19、7/3→2027-01-03、8/7→2027-02-07、9/4→2027-03-04 起滚动开放 2026-12-07 复查：网页/官方路本轮无新评价。 2026-12-08 复查：网页/官方路本轮无新评价。 2026-12-09 复查：网页/官方路本轮无新评价。 2026-12-10 复查：新评价已加入详情（Kimberly W.，Dec 8，4★；TheDyrt 计数 100→101）。 2026-12-11 复查：网页/官方路本轮无新评价；TheDyrt 101（Kimberly W. Dec 8 已入站）。 2026-12-12 复查：网页/官方路本轮无新评价；TheDyrt 101（Kimberly W. Dec 8 已入站）。 2026-12-13 复查：本轮无新评价；TheDyrt 101（Kimberly W. Dec 8 仍在列表）。 2026-12-14 复查：本轮无新评价；TheDyrt 101（Kimberly W. Dec 8 仍在列表）。 2026-12-15 复查：本轮无新评价；TheDyrt 101（Kimberly W. Dec 8 仍在列表）。 2026-12-16 复查：本轮无新评价；TheDyrt 101（Kimberly W. Dec 8 仍在列表）；小红书严格新 1 条（Miami South Beach）深读确认与本园无关。 2026-12-17 复查：本轮无新评价；TheDyrt 101（Kimberly W. Dec 8 仍在列表）。 2026-12-18 复查：本轮无新评价；TheDyrt 101（Kimberly W. Dec 8 仍在）。 2026-12-19 复查：6/19 未开窗（12-19 再来）；本轮无新评价；TheDyrt 101。 2026-12-20 复查：6/19 首查 ALL 243/非 ADA 239。本轮无新评价；TheDyrt 101；小红书严格新 1 条为迈阿密 South Beach 帖、深读确认无关。 2026-12-21 复查：6/19 现 ALL 239/非 ADA 235（−4）；6/20 首查 265/260。本轮无新评价。 2026-12-22 复查：6/19 现 ALL 235/非 ADA 231；6/20 现 256/251；6/21 首查 270/264。本轮无新评价。 2026-12-23 复查：6/19 现 ALL 231/非 ADA 227；6/20 现 253/248；6/21 现 265/261；6/22 首查 277/273。本轮无新评价。 2026-12-24 复查：6/19 现 ALL 232/非 ADA 228；6/20 现 253/248；6/21 现 265/261；6/22 现 277/273；6/23 首查 266/262；小红书严格新 1 条为迈阿密帖、深读无关。本轮无新评价。 2026-12-25 复查：6/19 现 ALL 230/非 ADA 226；6/20 现 251/246；6/21 现 264/260；6/22 现 275/271；6/23 现 259/255；6/24 首查 233/229；TheDyrt 计数 101→102、最新仍 Dec 8。本轮无新评价。 2026-12-26 复查：6/19 现 ALL 229/非 ADA 225；6/20 现 250/245；6/21 现 264/260；6/22 现 274/270；6/23 现 258/254；6/24 现 229/225；6/25 首查 228/224；TheDyrt 102 不变。本轮无新评价。 2026-12-27 复查：6/19 现 ALL 224/非 ADA 220；6/20 现 245/240；6/21 现 259/255；6/22 现 268/264；6/23 现 254/250；6/24 现 229/225；6/25 现 224/220；6/26 首查 218/214。本轮无新评价。 2026-12-28 复查（ALL/非 ADA）：6/19 222/218、6/20 243/238、6/21 258/254、6/22 266/262、6/23 252/248、6/24 223/219、6/25 211/207、6/26 203/199。本轮无新评价。 2026-12-29 复查（ALL/非 ADA）：6/19 219/215、6/20 241/236、6/21 255/251、6/22 263/259、6/23 248/244、6/24 217/213、6/25 205/201、6/26 196/192、6/27 237/232（首查/新放）。本轮无新评价。 2026-12-30 复查（ALL/非 ADA）：6/19 216/212、6/20 241/236、6/21 254/250、6/22 262/258、6/23 246/242、6/24 210/206、6/25 196/192、6/26 187/183、6/27 230/225、6/28 270/265（首查/新放）。本轮无新评价。 2026-12-31 复查（ALL/非 ADA）：6/19 211/207、6/20 238/233、6/21 252/248、6/22 261/257、6/23 244/240、6/24 207/203、6/25 194/190、6/26 184/180、6/27 227/222、6/28 267/262、6/29 243/238（首查/新放）。本轮无新评价。 2027-01-01 复查（ALL/非 ADA）：6/19 209/205、6/20 236/231、6/21 252/248、6/22 261/257、6/23 242/238、6/24 205/201、6/25 192/188、6/26 182/178、6/27 226/221、6/28 263/258、6/29 239/234、6/30 227/222（正式入表）。本轮无新评价。 2027-01-02 复查（ALL/非 ADA）：6/19 203/199、6/20 235/230、6/21 249/245、6/22 258/254、6/23 239/235、6/24 203/199、6/25 188/184、6/26 179/175、6/27 225/220、6/28 262/257、6/29 237/232、6/30 221/216、7/1 180/175（今晨放号首查入表）。本轮无新评价。",
  },
  {
    campId: 32,
    reason: "俄勒冈 6 个月窗口未开",
    checkNote: "6 个月滚动（自然月到日，每日早 6 点上线）：6/19→2026-12-19、7/3→2027-01-03、8/7→2027-02-07、9/4→2027-03-04 起滚动开放 2026-12-07 复查：网页/官方路本轮无新评价；TheDyrt +1 仍未定位。 2026-12-08 复查：网页/官方路本轮无新评价；TheDyrt 92（+1）仍未定位。 2026-12-09 复查：网页/官方路本轮无新评价；TheDyrt 92（+1）仍未定位。 2026-12-10 复查：网页/官方路本轮无新评价；TheDyrt 92（+1）仍未定位。 2026-12-11 复查：网页/官方路本轮无新评价；TheDyrt 92（Leonard H. Oct 10, 2026；+1 仍未定位）。 2026-12-12 复查：网页/官方路本轮无新评价；TheDyrt 92（Leonard H. Oct 10；+1 仍未定位）。 2026-12-13 复查：本轮无新评价；TheDyrt 92（+1 仍未定位）。 2026-12-14 复查：本轮无新评价；TheDyrt 92（+1 仍未定位）。 2026-12-15 复查：本轮无新评价；TheDyrt 92（+1 仍未定位）。 2026-12-16 复查：本轮无新评价；TheDyrt 92（+1 仍未定位）。 2026-12-17 复查：本轮无新评价；TheDyrt 92（+1 仍未定位）。 2026-12-18 复查：本轮无新评价；TheDyrt 92（+1 仍未定位）。 2026-12-19 复查：6/19 未开窗（12-19 再来）；本轮无新评价；TheDyrt 92。 2026-12-20 复查：6/19 首查 ALL 201/非 ADA 195。本轮无新评价；TheDyrt 92。 2026-12-21 复查：6/19 现 ALL 197/非 ADA 191（−4）；6/20 首查 242/235。本轮无新评价。 2026-12-22 复查：6/19 现 ALL 196/非 ADA 190；6/20 现 241/234；6/21 首查 248/241。本轮无新评价。 2026-12-23 复查：6/19 现 ALL 191/非 ADA 185；6/20 现 238/231；6/21 现 245/238；6/22 首查 253/246。本轮无新评价。 2026-12-24 复查：6/19 现 ALL 191/非 ADA 185；6/20 现 236/229；6/21 现 241/234；6/22 现 249/242；6/23 首查 250/243。本轮无新评价。 2026-12-25 复查：6/19 现 ALL 189/非 ADA 183；6/20 现 231/224；6/21 现 237/230；6/22 现 245/238；6/23 现 245/238；6/24 首查 238/231。本轮无新评价。 2026-12-26 复查：6/19 现 ALL 178/非 ADA 172；6/20 现 229/222；6/21 现 235/228；6/22 现 243/236；6/23 现 243/236；6/24 现 230/223；6/25 首查 214/207。本轮无新评价。 2026-12-27 复查：6/19 现 ALL 166/非 ADA 160；6/20 现 225/218；6/21 现 231/224；6/22 现 241/234；6/23 现 238/231；6/24 现 220/213；6/25 现 194/187；6/26 首查 186/179。本轮无新评价。 2026-12-28 复查（ALL/非 ADA）：6/19 159/153、6/20 224/217、6/21 230/223、6/22 240/233、6/23 232/225、6/24 215/208、6/25 185/178、6/26 179/172。本轮无新评价。 2026-12-29 复查（ALL/非 ADA）：6/19 148/142、6/20 218/211、6/21 225/219、6/22 237/231、6/23 228/222、6/24 211/205、6/25 180/174、6/26 174/167、6/27 200/193（首查/新放）。TheDyrt 新评价（Ursula H.，Dec 28，92→93）已入详情。 2026-12-30 复查（ALL/非 ADA）：6/19 142/136、6/20 217/210、6/21 224/218、6/22 236/230、6/23 226/220、6/24 209/203、6/25 177/171、6/26 172/165、6/27 197/190、6/28 196/189（首查/新放）。本轮无新评价。 2026-12-31 复查（ALL/非 ADA）：6/19 136/130、6/20 215/208、6/21 224/218、6/22 235/229、6/23 224/218、6/24 205/199、6/25 170/164、6/26 164/157、6/27 195/188、6/28 194/187、6/29 181/174（首查/新放）。本轮无新评价。 2027-01-01 复查（ALL/非 ADA）：6/19 135/129、6/20 212/205、6/21 221/215、6/22 233/227、6/23 222/216、6/24 199/193、6/25 163/157、6/26 157/150、6/27 192/185、6/28 194/187、6/29 181/174、6/30 134/127（正式入表）。新评价 1 条：TheDyrt Ursula H. 2026-12-28（暴雨+king tides 仍安全、D47 位不错、海滩侵蚀严重；昨日检查后才显示）。 2027-01-02 复查（ALL/非 ADA）：6/19 124/118、6/20 208/201、6/21 218/212、6/22 229/223、6/23 219/213、6/24 195/189、6/25 159/153、6/26 153/146、6/27 189/182、6/28 193/186、6/29 180/173、6/30 119/112、7/1 61/55（今晨放号首查入表）。新评价 1 条：TheDyrt Ian L. 2026-12-31（hiker/biker 区方便但人车多、停车场灯整夜亮；修车架/储物柜带 USB；傍晚有郊狼；A 环淋浴旧；昨日检查后才显示）。",
  },
  {
    campId: 33,
    reason: "俄勒冈 6 个月窗口未开",
    checkNote: "6 个月滚动（自然月到日，每日早 6 点上线）：6/19→2026-12-19、7/3→2027-01-03、8/7→2027-02-07、9/4→2027-03-04 起滚动开放 2026-12-07 复查：网页/官方路本轮无新评价；TheDyrt +5 仍未定位；日间开放/关闭冲突仍未裁决。 2026-12-08 复查：网页/官方路本轮无新评价；TheDyrt 79（+5，评分 4.3–4.4）仍未定位；日间开放/关闭冲突仍未裁决；闭园窗口 Jan 1–Feb 28, 2027 由 OPRD Special Notices + ReserveAmerica 双官方确认。 2026-12-09 复查：网页/官方路本轮无新评价；TheDyrt 79（+5，评分 4.3–4.4）仍未定位；日间开放/关闭冲突仍未裁决；闭园窗口 Jan 1–Feb 28, 2027 由 OPRD Special Notices + ReserveAmerica 双官方确认。 2026-12-10 复查：日间区开/关冲突基本解决（ReserveAmerica 口径：营地 + 可预订日间设施 Jan 1–Feb 28, 2027 关闭、日间区域保持开放无水），已加入详情；TheDyrt 79（+5）仍未定位；Camper News Now 异数待下轮确认。 2026-12-11 复查：网页/官方路本轮无新评价；TheDyrt 79（Sep 20, 2026；+5 仍未定位）；Camper News Now Jan 4–约 Feb 5 异数记为长期第三方口径差异、不再每轮重核（ReserveAmerica 口径 Jan 1–Feb 28, 2027 为准）。 2026-12-12 复查：网页/官方路本轮无新评价；TheDyrt 79（Sep 20；+5 仍未定位）；Camper News Now 异数沿用长期口径差异、未重核。 2026-12-13 复查：本轮无新评价；TheDyrt 79（+5 仍未定位）；Camper News Now 异数沿用、RA 口径为准。 2026-12-14 复查：本轮无新评价；TheDyrt 79（+5 仍未定位）；Camper News Now 异数沿用、RA 口径为准。 2026-12-15 复查：本轮无新评价；TheDyrt 79（+5 仍未定位）。 2026-12-16 复查：本轮无新评价；TheDyrt 79（+5 仍未定位）。 2026-12-17 复查：本轮无新评价；TheDyrt 79（+5 仍未定位）。 2026-12-18 复查：本轮无新评价；TheDyrt 79（+5 仍未定位）；2027-01-01–02-28 全园关闭维持。 2026-12-19 复查：6/19 未开窗（12-19 再来）；本轮无新评价；TheDyrt 79；2027-01-01–02-28 关闭维持。 2026-12-20 复查：6/19 首查 ALL 303/非 ADA 299；2027-01-01–02-28 关闭维持。本轮无新评价；TheDyrt 79。 2026-12-21 复查：6/19 现 ALL 294/非 ADA 290（−9）；6/20 首查 317/313；2027-01-01–02-28 关闭维持。本轮无新评价。 2026-12-22 复查：6/19 现 ALL 287/非 ADA 283；6/20 现 309/305；6/21 首查 325/321；2027-01-01–02-28 关闭维持。本轮无新评价。 2026-12-23 复查：6/19 现 ALL 284/非 ADA 280；6/20 现 311/307；6/21 现 326/322；6/22 首查 328/324。本轮无新评价。 2026-12-24 复查：6/19 现 ALL 283/非 ADA 279；6/20 现 310/306；6/21 现 325/321；6/22 现 327/323；6/23 首查 314/310。本轮无新评价。 2026-12-25 复查：6/19 现 ALL 283/非 ADA 279；6/20 现 310/306；6/21 现 324/320；6/22 现 326/322；6/23 现 313/309；6/24 首查 309/305。本轮无新评价。 2026-12-26 复查：6/19 现 ALL 279/非 ADA 275；6/20 现 307/303；6/21 现 325/321；6/22 现 327/323；6/23 现 314/310；6/24 现 308/304；6/25 首查 313/309；2027-01-01–02-28 全营地关（既有条补记）。本轮无新评价。 2026-12-27 复查：6/19 现 ALL 275/非 ADA 271；6/20 现 303/299；6/21 现 321/317；6/22 现 323/319；6/23 现 310/306；6/24 现 301/297；6/25 现 303/299；6/26 首查 303/299。本轮无新评价。 2026-12-28 复查（ALL/非 ADA）：6/19 274/270、6/20 303/299、6/21 320/316、6/22 322/318、6/23 308/304、6/24 298/294、6/25 299/295、6/26 300/296。本轮无新评价。 2026-12-29 复查（ALL/非 ADA）：6/19 274/270、6/20 303/299、6/21 319/315、6/22 320/316、6/23 306/302、6/24 297/293、6/25 298/294、6/26 299/295、6/27 275/271（首查/新放）。本轮无新评价。 小红书严格新 2 条无关（奥克兰二手帐篷、北京南海子）。 2026-12-30 复查（ALL/非 ADA）：6/19 277/273、6/20 304/300、6/21 320/316、6/22 321/317、6/23 308/304、6/24 299/295、6/25 300/296、6/26 301/297、6/27 277/273、6/28 276/272（首查/新放）。本轮无新评价。 2026-12-31 复查（ALL/非 ADA）：6/19 275/271、6/20 302/298、6/21 319/315、6/22 319/315、6/23 306/302、6/24 299/295、6/25 299/295、6/26 300/296、6/27 277/273、6/28 276/272、6/29 272/268（首查/新放）。本轮无新评价。 2027-01-01 复查（ALL/非 ADA）：6/19 275/271、6/20 302/298、6/21 318/314、6/22 318/314、6/23 305/301、6/24 299/295、6/25 299/295、6/26 300/296、6/27 277/273、6/28 276/272、6/29 271/267、6/30 253/249（正式入表）。本轮无新评价。 2027-01-02 复查（ALL/非 ADA）：6/19 274/270、6/20 302/298、6/21 318/314、6/22 317/313、6/23 303/299、6/24 295/291、6/25 291/287、6/26 292/288、6/27 275/271、6/28 276/272、6/29 271/267、6/30 249/245、7/1 218/214（今晨放号首查入表）。本轮无新评价。",
  },
  {
    campId: 34,
    reason: "俄勒冈 6 个月窗口未开",
    checkNote: "6 个月滚动（自然月到日，每日早 6 点上线）：6/19→2026-12-19、7/3→2027-01-03、8/7→2027-02-07、9/4→2027-03-04 起滚动开放 2026-12-07 复查：网页/官方路本轮无新评价。 2026-12-08 复查：网页/官方路本轮无新评价。 2026-12-09 复查：网页/官方路本轮无新评价。 2026-12-10 复查：网页/官方路本轮无新评价。 2026-12-11 复查：网页/官方路本轮无新评价；TheDyrt 82（Ellie B. Nov 19, 2026）。 2026-12-12 复查：网页/官方路本轮无新评价；TheDyrt 82（Ellie B. Nov 19）。 2026-12-13 复查：本轮无新评价；TheDyrt 82（Ellie B. Nov 19）。 2026-12-14 复查：本轮无新评价；TheDyrt 82（Ellie B. Nov 19）。 2026-12-15 复查：本轮无新评价；TheDyrt 82（Ellie B. Nov 19）。 2026-12-16 复查：本轮无新评价；TheDyrt 82（Ellie B. Nov 19）。 2026-12-17 复查：本轮无新评价；TheDyrt 82（Ellie B. Nov 19）。 2026-12-18 复查：本轮无新评价；TheDyrt 82。 2026-12-19 复查：6/19 未开窗（12-19 再来）；本轮无新评价；TheDyrt 82。 2026-12-20 复查：6/19 首查 ALL 43/非 ADA 39。本轮无新评价；TheDyrt 82。 2026-12-21 复查：6/19 现 ALL 38/非 ADA 34（−5）；6/20 首查 71/65。本轮无新评价。 2026-12-22 复查：6/19 现 ALL 30/非 ADA 26；6/20 现 62/56；6/21 首查 79/72。本轮无新评价。 2026-12-23 复查：6/19 现 ALL 32/非 ADA 28；6/20 现 61/55；6/21 现 77/70；6/22 首查 68/61。本轮无新评价。 2026-12-24 复查：6/19 现 ALL 24/非 ADA 20；6/20 现 59/53；6/21 现 80/73；6/22 现 69/62；6/23 首查 64/58；新博客 Dec 23 清单文涉本园（非评价）。本轮无新评价。 2026-12-25 复查：6/19 现 ALL 23/非 ADA 19；6/20 现 57/51；6/21 现 76/69；6/22 现 63/56；6/23 现 60/54；6/24 首查 59/52。本轮无新评价。 2026-12-26 复查：6/19 现 ALL 23/非 ADA 20；6/20 现 58/53；6/21 现 77/71；6/22 现 64/58；6/23 现 62/56；6/24 现 58/51；6/25 首查 48/41（非 ADA 口径较基线每日高 1，原因未明）。本轮无新评价。 2026-12-27 复查：6/19 现 ALL 17/非 ADA 14；6/20 现 54/49；6/21 现 72/66；6/22 现 59/53；6/23 现 60/54；6/24 现 52/45；6/25 现 38/31；6/26 首查 42/35。本轮无新评价。 2026-12-28 复查（ALL/非 ADA）：6/19 14/11、6/20 52/47、6/21 72/66、6/22 59/53、6/23 58/52、6/24 50/43、6/25 31/24、6/26 29/22。本轮无新评价。 2026-12-29 复查（ALL/非 ADA）：6/19 15/12、6/20 52/47、6/21 71/65、6/22 61/55、6/23 59/53、6/24 51/44、6/25 30/23、6/26 26/19、6/27 59/52（首查/新放）。本轮无新评价。 2026-12-30 复查（ALL/非 ADA）：6/19 14/11、6/20 51/46、6/21 69/63、6/22 59/53、6/23 56/50、6/24 49/42、6/25 28/21、6/26 24/17、6/27 56/50、6/28 47/43（首查/新放）。本轮无新评价。 2026-12-31 复查（ALL/非 ADA）：6/19 14/11、6/20 51/46、6/21 69/63、6/22 58/52、6/23 54/48、6/24 47/40、6/25 25/18、6/26 23/16、6/27 56/50、6/28 48/44、6/29 50/46（首查/新放）。本轮无新评价。 2027-01-01 复查（ALL/非 ADA）：6/19 10/7、6/20 51/46、6/21 69/63、6/22 57/51、6/23 53/47、6/24 46/39、6/25 24/18、6/26 21/15、6/27 53/48、6/28 44/41、6/29 48/44、6/30 48/42（正式入表）。本轮无新评价。 2027-01-02 复查（ALL/非 ADA）：6/19 10/7、6/20 51/46、6/21 69/63、6/22 57/51、6/23 53/47、6/24 46/39、6/25 18/12、6/26 15/9、6/27 49/44、6/28 43/40、6/29 48/44、6/30 48/42、7/1 45/39（今晨放号首查入表）。本轮无新评价。",
  },
  {
    campId: 38,
    reason: "俄勒冈 6 个月窗口未开",
    checkNote: "6 个月滚动（自然月到日，每日早 6 点上线）：6/19→2026-12-19、7/3→2027-01-03、8/7→2027-02-07、9/4→2027-03-04 起滚动开放 2026-12-07 复查：网页/官方路本轮无新评价；TheDyrt 121 与站上 125 差 4 仍未定位。 2026-12-08 复查：网页/官方路本轮无新评价；TheDyrt 营地页 121 与区域列表 125 差异持续未收敛。 2026-12-09 复查：网页/官方路本轮无新评价；TheDyrt 营地页 121 与区域列表 125 差异持续未收敛。 2026-12-10 复查：网页/官方路本轮无新评价；TheDyrt 营地页与区域列表均 125 条，12-09 已判定为计数同步（本轮 125 条未动）。 2026-12-11 复查：网页/官方路本轮无新评价；TheDyrt 125（Mayli E. Nov 5, 2026）。 2026-12-12 复查：网页/官方路本轮无新评价；TheDyrt 125（Mayli E. Nov 5）。 2026-12-13 复查：本轮无新评价；TheDyrt 125（Mayli E. Nov 5）。 2026-12-14 复查：本轮无新评价；TheDyrt 125（Mayli E. Nov 5）。 2026-12-15 复查：本轮无新评价；TheDyrt 125（Mayli E. Nov 5）。 2026-12-16 复查：本轮无新评价；TheDyrt 125（Mayli E. Nov 5）。 2026-12-17 复查：本轮无新评价；TheDyrt 125（Mayli E. Nov 5）。 2026-12-18 复查：本轮无新评价；TheDyrt 125。 2026-12-19 复查：6/19 未开窗（12-19 再来）；本轮无新评价；TheDyrt 125。 2026-12-20 复查：6/19 首查 ALL 68/非 ADA 68。本轮无新评价；TheDyrt 125。 2026-12-21 复查：6/19 现 ALL 63/非 ADA 63（−5）；6/20 首查 85/84。本轮无新评价。 2026-12-22 复查：6/19 现 ALL 62/非 ADA 62；6/20 现 84/83；6/21 首查 4/4（仅 Yurt/Cabin/Group 类）。本轮无新评价。 2026-12-23 复查：6/19 现 ALL 62/非 ADA 62；6/20 现 85/84；6/21 现 83/82（标准位已放出）；6/22 首查 85/84。本轮无新评价。 2026-12-24 复查：6/19 现 ALL 62/非 ADA 62；6/20 现 85/84；6/21 现 80/80；6/22 现 82/82；6/23 首查 81/81。本轮无新评价。 2026-12-25 复查：6/19 现 ALL 60/非 ADA 60；6/20 现 83/82；6/21 现 77/77；6/22 现 80/80；6/23 现 81/81；6/24 首查 90/90。本轮无新评价。 2026-12-26 复查：6/19 现 ALL 58/非 ADA 58；6/20 现 82/81；6/21 现 72/72；6/22 现 76/76；6/23 现 77/77；6/24 现 88/88；6/25 首查 86/86。本轮无新评价。 2026-12-27 复查：6/19 现 ALL 55/非 ADA 55；6/20 现 80/79；6/21 现 70/70；6/22 现 74/74；6/23 现 73/73；6/24 现 82/82；6/25 现 78/78；6/26 首查 82/82。本轮无新评价。 2026-12-28 复查（ALL/非 ADA）：6/19 54/54、6/20 78/77、6/21 66/66、6/22 70/70、6/23 71/71、6/24 77/77、6/25 75/75、6/26 79/79。本轮无新评价。 2026-12-29 复查（ALL/非 ADA）：6/19 54/54、6/20 80/79、6/21 68/68、6/22 72/72、6/23 72/72、6/24 75/75、6/25 71/71、6/26 73/73、6/27 69/69（首查/新放）。本轮无新评价。 2026-12-30 复查（ALL/非 ADA）：6/19 52/52、6/20 78/77、6/21 66/66、6/22 70/70、6/23 72/72、6/24 75/75、6/25 71/71、6/26 72/72、6/27 67/67、6/28 62/61（首查/新放）。本轮无新评价。 营地 parkId 实为 405331（站上 bookingUrl 的 402257 为野餐亭，已修正）。 2026-12-31 复查（ALL/非 ADA）：6/19 51/51、6/20 78/77、6/21 65/65、6/22 68/68、6/23 69/69、6/24 68/68、6/25 66/66、6/26 67/67、6/27 64/64、6/28 60/59、6/29 57/56（首查/新放）。本轮无新评价。 2027-01-01 复查（ALL/非 ADA）：6/19 47/47、6/20 76/75、6/21 62/62、6/22 66/66、6/23 66/66、6/24 64/64、6/25 62/62、6/26 63/63、6/27 61/61、6/28 57/56、6/29 55/54、6/30 49/48（正式入表）。本轮无新评价。 2027-01-02 复查（ALL/非 ADA）：6/19 45/45、6/20 76/75、6/21 62/62、6/22 65/65、6/23 65/65、6/24 64/64、6/25 62/62、6/26 63/63、6/27 60/60、6/28 57/56、6/29 55/54、6/30 48/47、7/1 47/46（今晨放号首查入表）。新评价 1 条：TheDyrt Bob B. 2026-12-31（海岸景顶级本可 5 星，浴室差、C 环淋浴 remodel 关闭；昨日检查后才显示）。",
  },
  {
    campId: 46,
    reason: "俄勒冈 6 个月窗口未开",
    checkNote: "6 个月滚动（自然月到日，每日早 6 点上线）：6/19→2026-12-19、7/3→2027-01-03、8/7→2027-02-07、9/4→2027-03-04 起滚动开放 2026-12-07 复查：网页/官方路本轮无新评价；TripAdvisor 另一实体（d8370050，12 条评价）与站上 192 条冲突、下轮用站上链接重读。 2026-12-08 复查：网页/官方路本轮无新评价；TripAdvisor 实体已分清：d294415 主 listing 192 条（Newberg）与d8370050 小 listing 12 条（Saint Paul）；or30 记载 Kim R Jul 2026 五星本轮在主页未再浮现、待核。 2026-12-09 复查：网页/官方路本轮无新评价；TripAdvisor 实体已分清：d294415 主 listing 192 条（Newberg）与 d8370050 小 listing 12 条（Saint Paul）；or30 记载 Kim R Jul 2026 五星本轮在主页未再浮现、待核。 2026-12-10 复查：网页/官方路本轮无新评价；TripAdvisor 两实体已分清（12-09）；or30 Kim R Jul 2026 五星仍待核。 2026-12-11 复查：网页/官方路本轮无新评价；TheDyrt 69。 2026-12-12 复查：网页/官方路本轮无新评价；TheDyrt 69。 2026-12-13 复查：本轮无新评价；TheDyrt 69。 2026-12-14 复查：本轮无新评价；TheDyrt 69。 2026-12-15 复查：本轮无新评价；TheDyrt 69。 2026-12-16 复查：本轮无新评价；TheDyrt 69。 2026-12-17 复查：本轮无新评价；TheDyrt 69。 2026-12-18 复查：新评价 1 条：Jim B. Dec. 17, 2026 五星（TheDyrt 69→70，雨天窝营地、还会再来），详情已更新。 2026-12-19 复查：6/19 未开窗（12-19 再来）；本轮无新评价（Jim B. Dec 17 仍最新）；TheDyrt 70。 2026-12-20 复查：6/19 首查 ALL 57/非 ADA 52。本轮无新评价（Jim B. Dec 17 仍最新）；TheDyrt 70。 2026-12-21 复查：6/19 现 ALL 52/非 ADA 48（−5）；6/20 首查 85/80。本轮无新评价（Jim B. Dec 17 仍最新）。 2026-12-22 复查：6/19 现 ALL 43/非 ADA 39；6/20 现 76/71；6/21 首查 84/78。本轮无新评价（Jim B. Dec 17 仍最新）。 2026-12-23 复查：6/19 现 ALL 51/非 ADA 47；6/20 现 84/79；6/21 现 90/84；6/22 首查 90/84。本轮无新评价。 2026-12-24 复查：6/19 现 ALL 47/非 ADA 43；6/20 现 80/75；6/21 现 88/82；6/22 现 88/82；6/23 首查 81/75。本轮无新评价。 2026-12-25 复查：6/19 现 ALL 44/非 ADA 40；6/20 现 78/73；6/21 现 88/82；6/22 现 88/82；6/23 现 79/73；6/24 首查 73/67。本轮无新评价。 2026-12-26 复查：6/19 现 ALL 43/非 ADA 39；6/20 现 78/73；6/21 现 88/82；6/22 现 88/82；6/23 现 79/73；6/24 现 73/67；6/25 首查 74/68。本轮无新评价。 2026-12-27 复查：6/19 现 ALL 31/非 ADA 27；6/20 现 77/72；6/21 现 87/81；6/22 现 87/81；6/23 现 79/73；6/24 现 72/66；6/25 现 69/63；6/26 首查 67/61。本轮无新评价。 2026-12-28 复查（ALL/非 ADA）：6/19 31/27、6/20 68/63、6/21 78/72、6/22 78/72、6/23 71/65、6/24 59/53、6/25 56/50、6/26 54/48。本轮无新评价。 2026-12-29 复查（ALL/非 ADA）：6/19 29/25、6/20 67/62、6/21 78/72、6/22 78/72、6/23 71/65、6/24 58/52、6/25 56/50、6/26 54/48、6/27 71/65（首查/新放）。本轮无新评价。 2026-12-30 复查（ALL/非 ADA）：6/19 36/32、6/20 75/70、6/21 86/80、6/22 86/80、6/23 79/73、6/24 66/60、6/25 62/56、6/26 59/53、6/27 78/72、6/28 83/77（首查/新放）。本轮无新评价。 ALL 口径今含 GDAY/PICNIC（昨日未含，表面 +5..+8 非真实放量）。 2026-12-31 复查（ALL/非 ADA）：6/19 35/31、6/20 75/70、6/21 86/80、6/22 86/80、6/23 78/72、6/24 65/59、6/25 59/53、6/26 55/49、6/27 75/69、6/28 80/74、6/29 82/76（首查/新放）。本轮无新评价。 ALL 口径含 GDAY/PICNIC（延续昨日口径）。 2027-01-01 复查（ALL/非 ADA）：6/19 35/31、6/20 75/70、6/21 86/80、6/22 86/80、6/23 79/73、6/24 66/60、6/25 58/52、6/26 54/48、6/27 74/68、6/28 80/74、6/29 82/76、6/30 74/69（正式入表）。本轮无新评价。 ALL 口径含 GDAY/PICNIC（延续昨日口径）。 2027-01-02 复查（ALL/非 ADA）：6/19 35/31、6/20 75/70、6/21 86/80、6/22 86/80、6/23 79/73、6/24 66/60、6/25 57/51、6/26 53/47、6/27 74/68、6/28 80/74、6/29 82/76、6/30 73/68、7/1 54/49（今晨放号首查入表）。本轮无新评价。 ALL 口径含 GDAY/PICNIC（延续昨日口径）。",
  },
  {
    campId: 15,
    reason: "俄勒冈 6 个月窗口未开",
    checkNote: "6 个月滚动（自然月到日，每日早 6 点上线）：6/19→2026-12-19、7/3→2027-01-03、8/7→2027-02-07、9/4→2027-03-04 起滚动开放 2026-12-07 复查：网页/官方路本轮无新评价。 2026-12-08 复查：新评价已加入详情（见 campgrounds.ts）；TheDyrt 计数 117–118。 2026-12-09 复查：新评价 Dee A. Dec 2 已于 12-03/04 录入、不重复加；TheDyrt 计数 118→119（+1 未定位）。 2026-12-10 复查：网页/官方路本轮无新评价；TheDyrt 计数 119（+1 仍未定位）。 2026-12-11 复查：网页/官方路本轮无新评价；TheDyrt 119（最新 Dee A. Dec 2, 2026；+1 仍未定位）。 2026-12-12 复查：网页/官方路本轮无新评价；TheDyrt 119（Dee A. Dec 2；+1 仍未定位）。 2026-12-13 复查：本轮无新评价；TheDyrt 119（Dee A. Dec 2 仍在列表；+1 仍未定位）。 2026-12-14 复查：本轮无新评价；TheDyrt 119（Dee A. Dec 2 仍在列表；+1 仍未定位）。 2026-12-15 复查：本轮无新评价；TheDyrt 119（Dee A. Dec 2 仍在列表；+1 仍未定位）。 2026-12-16 复查：本轮无新评价；TheDyrt 119（Dee A. Dec 2 仍在列表；+1 仍未定位）。 2026-12-17 复查：本轮无新评价；TheDyrt 119（Dee A. Dec 2 仍在列表；+1 仍未定位）。 2026-12-18 复查：本轮无新评价；TheDyrt 119（Dee A. Dec 2 仍在；+1 仍未定位）。 2026-12-19 复查：6/19 未开窗（12-19 再来）；本轮无新评价；TheDyrt 119。 2026-12-20 复查：6/19 首查 ALL 120/非 ADA 118。本轮无新评价；TheDyrt 119。 2026-12-21 复查：6/19 现 ALL 110/非 ADA 108（−10）；6/20 首查 181/178。本轮无新评价。 2026-12-22 复查：6/19 现 ALL 106/非 ADA 104；6/20 现 175/172；6/21 首查 17/17（仅 Yurt/Cabin/Group 类）。本轮无新评价。 2026-12-23 复查：6/19 现 ALL 103/非 ADA 101；6/20 现 173/170；6/21 现 197/194（标准位已放出）；6/22 首查 205/202。本轮无新评价。 2026-12-24 复查：6/19 现 ALL 102/非 ADA 100；6/20 现 173/170；6/21 现 195/192；6/22 现 198/195；6/23 首查 198/195。本轮无新评价。 2026-12-25 复查：6/19 现 ALL 99/非 ADA 97；6/20 现 171/168；6/21 现 194/191；6/22 现 196/193；6/23 现 193/190；6/24 首查 163/160。本轮无新评价。 2026-12-26 复查：6/19 现 ALL 94/非 ADA 92；6/20 现 168/165；6/21 现 193/190；6/22 现 195/192；6/23 现 191/188；6/24 现 158/155；6/25 首查 149/146。本轮无新评价。 2026-12-27 复查：6/19 现 ALL 91/非 ADA 89；6/20 现 161/158；6/21 现 186/183；6/22 现 190/187；6/23 现 185/182；6/24 现 146/143；6/25 现 129/126；6/26 首查 135/132。本轮无新评价。 2026-12-28 复查（ALL/非 ADA）：6/19 89/87、6/20 159/156、6/21 184/181、6/22 186/183、6/23 181/178、6/24 135/132、6/25 115/112、6/26 123/120。本轮无新评价。 2026-12-29 复查（ALL/非 ADA）：6/19 85/83、6/20 152/149、6/21 178/175、6/22 179/176、6/23 176/173、6/24 129/126、6/25 105/102、6/26 111/108、6/27 128/125（首查/新放）。本轮无新评价。 2026-12-30 复查（ALL/非 ADA）：6/19 77/75、6/20 146/143、6/21 175/172、6/22 177/174、6/23 173/170、6/24 127/124、6/25 99/96、6/26 106/103、6/27 125/122、6/28 147/144（首查/新放）。本轮无新评价。 2026-12-31 复查（ALL/非 ADA）：6/19 70/68、6/20 142/139、6/21 171/168、6/22 174/171、6/23 170/167、6/24 125/122、6/25 95/92、6/26 102/99、6/27 123/120、6/28 140/137、6/29 133/130（首查/新放）。本轮无新评价。 2027-01-01 复查（ALL/非 ADA）：6/19 62/60、6/20 137/134、6/21 170/167、6/22 173/170、6/23 170/167、6/24 125/122、6/25 90/87、6/26 97/94、6/27 118/115、6/28 136/133、6/29 129/126、6/30 98/95（正式入表）。本轮无新评价。 2027-01-02 复查（ALL/非 ADA）：6/19 55/53、6/20 130/127、6/21 168/165、6/22 173/170、6/23 171/168、6/24 120/117、6/25 78/75、6/26 84/81、6/27 114/111、6/28 131/128、6/29 126/123、6/30 80/77、7/1 39/36（今晨放号首查入表）。新评价 1 条：TheDyrt Ursula H. 2026-12-31（营地与海滩通道近期受创较重、近 Boiler Bay、101 清倒树路况差；昨日检查后才显示）。",
  },
  {
    campId: 20,
    reason: "俄勒冈 6 个月窗口未开",
    checkNote: "6 个月滚动（自然月到日，每日早 6 点上线）：6/19→2026-12-19、7/3→2027-01-03、8/7→2027-02-07、9/4→2027-03-04 起滚动开放 2026-12-07 复查：网页/官方路本轮无新评价。 2026-12-08 复查：网页/官方路本轮无新评价。 2026-12-09 复查：网页/官方路本轮无新评价。 2026-12-10 复查：网页/官方路本轮无新评价。 2026-12-11 复查：网页/官方路本轮无新评价；TheDyrt 88（Chad H. Nov 19, 2026；+1 仍未定位）。 2026-12-12 复查：网页/官方路本轮无新评价；TheDyrt 88（Chad H. Nov 19；+1 仍未定位）。 2026-12-13 复查：本轮无新评价；TheDyrt 88（Chad H. Nov 19；+1 仍未定位）。 2026-12-14 复查：本轮无新评价；TheDyrt 88（Chad H. Nov 19；+1 仍未定位）。 2026-12-15 复查：本轮无新评价；TheDyrt 88（Chad H. Nov 19；+1 仍未定位）。 2026-12-16 复查：本轮无新评价；TheDyrt 88（Chad H. Nov 19；+1 仍未定位）；小红书候选 1 条（Samaya 装备资讯）深读排除。 2026-12-17 复查：本轮无新评价；TheDyrt 88（Chad H. Nov 19；+1 仍未定位）。 2026-12-18 复查：本轮无新评价；TheDyrt 88（+1 仍未定位）。 2026-12-19 复查：6/19 未开窗（12-19 再来）；本轮无新评价；TheDyrt 88。 2026-12-20 复查：6/19 首查 ALL 40/非 ADA 34。本轮无新评价；TheDyrt 88。 2026-12-21 复查：6/19 现 ALL 37/非 ADA 31（−3）；6/20 首查 58/53。本轮无新评价。 2026-12-22 复查：6/19 现 ALL 34/非 ADA 28；6/20 现 55/50；6/21 首查 49/49。本轮无新评价。 2026-12-23 复查：6/19 现 ALL 36/非 ADA 30；6/20 现 57/52；6/21 现 56/51；6/22 首查 54/49。本轮无新评价。 2026-12-24 复查：6/19 现 ALL 35/非 ADA 29；6/20 现 55/50；6/21 现 54/49；6/22 现 52/47；6/23 首查 51/46。本轮无新评价。 2026-12-25 复查：6/19 现 ALL 35/非 ADA 29；6/20 现 55/50；6/21 现 54/49；6/22 现 51/46；6/23 现 49/44；6/24 首查 44/39。本轮无新评价。 2026-12-26 复查：6/19 现 ALL 35/非 ADA 29；6/20 现 55/50；6/21 现 54/49；6/22 现 51/46；6/23 现 49/44；6/24 现 43/38；6/25 首查 41/36。本轮无新评价。 2026-12-27 复查：6/19 现 ALL 32/非 ADA 26；6/20 现 51/46；6/21 现 51/46；6/22 现 50/45；6/23 现 48/43；6/24 现 42/37；6/25 现 37/32；6/26 首查 39/33。本轮无新评价。 2026-12-28 复查（ALL/非 ADA）：6/19 30/24、6/20 50/45、6/21 51/46、6/22 48/43、6/23 46/41、6/24 38/33、6/25 28/23、6/26 29/23。本轮无新评价。 2026-12-29 复查（ALL/非 ADA）：6/19 28/22、6/20 52/47、6/21 51/46、6/22 49/44、6/23 47/42、6/24 40/35、6/25 30/25、6/26 31/25、6/27 52/46（首查/新放）。本轮无新评价。 2026-12-30 复查（ALL/非 ADA）：6/19 28/22、6/20 52/47、6/21 51/46、6/22 47/42、6/23 47/42、6/24 40/35、6/25 29/24、6/26 30/24、6/27 51/45、6/28 49/43（首查/新放）。本轮无新评价。 2026-12-31 复查（ALL/非 ADA）：6/19 27/21、6/20 52/47、6/21 51/46、6/22 47/42、6/23 46/41、6/24 40/35、6/25 29/24、6/26 29/23、6/27 50/44、6/28 48/42、6/29 48/43（首查/新放）。本轮无新评价。 2027-01-01 复查（ALL/非 ADA）：6/19 27/21、6/20 52/47、6/21 51/46、6/22 47/42、6/23 46/41、6/24 39/34、6/25 28/23、6/26 29/23、6/27 50/44、6/28 48/42、6/29 48/43、6/30 39/34（正式入表）。本轮无新评价。 2027-01-02 复查（ALL/非 ADA）：6/19 27/21、6/20 52/47、6/21 51/46、6/22 47/42、6/23 46/41、6/24 39/34、6/25 28/23、6/26 29/23、6/27 50/44、6/28 48/42、6/29 48/43、6/30 39/34、7/1 29/24（今晨放号首查入表）。本轮无新评价。",
  },
  {
    campId: 21,
    reason: "全园关闭至 2027 年春",
    checkNote: "闭园至 2027 年春、无重开日，2027 年春复核重开日后再查，不按 12-19 抢 2026-12-07 复查：网页/官方路本轮无新评价；TheDyrt +3 仍未定位。 2026-12-08 复查：网页/官方路本轮无新评价；TheDyrt 118（+3）仍未定位。 2026-12-09 复查：网页/官方路本轮无新评价；TheDyrt 118（+3）仍未定位。 2026-12-10 复查：网页/官方路本轮无新评价；TheDyrt 118（+3）仍未定位。 2026-12-11 复查：网页/官方路本轮无新评价；TheDyrt 118（Jul 23, 2026；+3 仍未定位）。 2026-12-12 复查：网页/官方路本轮无新评价；TheDyrt 118（Jul 23；+3 仍未定位）；全园关闭至 2027 年春、无重开日。 2026-12-13 复查：本轮无新评价；TheDyrt 118（+3 仍未定位）；全园关闭至 2027 年春、无重开日。 2026-12-14 复查：本轮无新评价；TheDyrt 118（+3 仍未定位）；全园关闭至 2027 年春、无重开日。 2026-12-15 复查：本轮无新评价；TheDyrt 118（+3 仍未定位）；全园关闭至 2027 年春、无重开日。 2026-12-16 复查：本轮无新评价；TheDyrt 118（+3 仍未定位）；全园关闭至 2027 年春、无重开日。 2026-12-17 复查：本轮无新评价；TheDyrt 118（+3 仍未定位）；全园关闭至 2027 年春、无重开日。 2026-12-18 复查：本轮无新评价；TheDyrt 118（+3 仍未定位）；全园关闭至 2027 年春。 2026-12-19 复查：全园关闭确认：Day Use 与 Campground 2026-08-03 起施工关闭、无重开日；本轮无新评价；TheDyrt 118。 2026-12-20 复查：6/19 首查 0 位、全园关闭确认（2026-08-03 起施工关闭、无重开日）。本轮无新评价；TheDyrt 118。 2026-12-21 复查：6/19 仍 0、全园关闭；6/20 仅 Group Tent 1 位，标准营地仍关。本轮无新评价。 2026-12-22 复查：6/19 仍 0、全园关闭；6/20 仅 Group Tent 1 位；6/21 首查 2/2，标准营地仍关。本轮无新评价。 2026-12-23 复查：6/19 仍 0、全园关闭；6/20 仅 Group Tent 1 位；6/21 现 2/2；6/22 首查 2/2，标准营地仍关。本轮无新评价。 2026-12-24 复查：6/19 仍 0；6/20 仅 Group 1；6/21 现 2/2；6/22 现 2/2；6/23 首查 2/2 仅 Group；OR 新 notice 26640（North Trail 倒树关闭），详情已更新。本轮无新评价。 2026-12-25 复查：6/19 仍 0；6/20 仅 Group 1；6/21 现 2/2；6/22 现 2/2；6/23 现 2/2；6/24 首查 2/2 仅 Group；North Trail 倒树条 Dec 22 不变。本轮无新评价。 2026-12-26 复查：6/19 仍 0；6/20 仅 Group 1；6/21 现 2/2；6/22 现 2/2；6/23 现 2/2；6/24 现 1/1；6/25 首查 0（Group 亦 0）；关闭公告无变化。本轮无新评价。 2026-12-27 复查：6/19 现 0；6/20 现 1（Group Tent）；6/21 现 2；6/22 现 2；6/23 现 2；6/24 现 1；6/25 现 0；6/26 首查 0。全园关闭至 2027 年春不变。本轮无新评价。 2026-12-28 复查（ALL/非 ADA）：6/19 0、6/20 1/1、6/21 2/2、6/22 2/2、6/23 2/2、6/24 1/1、6/25 0、6/26 0。本轮无新评价。 Group Tent only，全园关闭至 2027 年春、无重开日。 2026-12-29 复查（ALL/非 ADA）：6/19 0/0、6/20 1/1、6/21 2/2、6/22 2/2、6/23 2/2、6/24 1/1、6/25 0/0、6/26 0/0、6/27 1/1（首查/新放）。本轮无新评价。 Group Tent only，全园关闭至 2027 年春、无重开日。 2026-12-30 复查（ALL/非 ADA）：6/19 0/0、6/20 1/1、6/21 2/2、6/22 2/2、6/23 2/2、6/24 1/1、6/25 0/0、6/26 0/0、6/27 1/1、6/28 2/2（首查/新放）。本轮无新评价。 Group Tent only，全园关闭至 2027 年春、无重开日。 2026-12-31 复查（ALL/非 ADA）：6/19 0/0、6/20 1/1、6/21 2/2、6/22 2/2、6/23 2/2、6/24 1/1、6/25 0/0、6/26 0/0、6/27 1/1、6/28 2/2、6/29 2/2（首查/新放）。本轮无新评价。 Group Tent only，全园关闭至 2027 年春、无重开日。 2027-01-01 复查（ALL/非 ADA）：6/19 0/0、6/20 1/1、6/21 2/2、6/22 2/2、6/23 2/2、6/24 1/1、6/25 0/0、6/26 0/0、6/27 0/0、6/28 1/1、6/29 1/1、6/30 1/1（正式入表）。本轮无新评价。 Group Tent only，全园关闭至 2027 年春、无重开日。 2027-01-02 复查（ALL/非 ADA）：6/19 0/0、6/20 1/1、6/21 2/2、6/22 2/2、6/23 2/2、6/24 1/1、6/25 0/0、6/26 0/0、6/27 0/0、6/28 1/1、6/29 1/1、6/30 0/0、7/1 0/0（今晨放号首查入表）。本轮无新评价。 7/1 全类型 0（无 beyond-window 提示、非未放号），6/30 由 1/1 降为 0/0；全园关闭至 2027 年春、无重开日。",
  },
  {
    campId: 36,
    reason: "俄勒冈 6 个月窗口未开",
    checkNote: "6 个月滚动（自然月到日，每日早 6 点上线）：6/19→2026-12-19、7/3→2027-01-03、8/7→2027-02-07、9/4→2027-03-04 起滚动开放 2026-12-07 复查：水位 12-06 13:00 1,431.71 英尺（399 天新低）；12-04 日均 1,438.96 英尺公布（2026 年最低日均）；1,425 英尺目标约 12-08–12-09 到达；santiamsilt 仍 12-05；Stayton 浊度仍 12-04（1.23 NTU）；开园简报 2027-01-04 不变。 2026-12-08 复查：深放水已于 12-01 开工；水位 12-07 16:00 1,428.77 英尺（日均 12-04 1,436.87、12-05 1,433.35、12-06 1,430.49）；1,425 目标约 12-08 晚至 12-09 到达，持水两周后一月内回补至 1,450；Stayton 浊度 12-07 1.78 NTU；6 站采样新批次 11-30（Mongold 4.48 NTU）；开园简报截正 2027-01-04、政府答辩 2027-02-01（早早“12 月 3 日截正”口径作废）。 2026-12-09 复查：水位 2026-12-08 13:00 1,427.23 英尺（1,425 目标尚未到达，预计 12-09 到达）；Stayton 浊度 2026-12-08 2.25 NTU（12-07：1.78）；6 站采样新批次 12-07（浊度全 NA）；开庭简报 2027-01-04、政府答辩 2027-02-01（早早“12 月 3 日开庭”口径作废）。 2026-12-10 复查：水位 12-09 16:00 1,426.90 英尺（Corps 按约 1,425 英尺口径宣布到达目标，下泄削减至约 1,750 cfs，持水最多两周后回蓄至 1,450）；Stayton 浊度 12-09 2.46 NTU；六站采样最新仍为 12-07 批次；法庭节点不变（开庭简报 2027-01-04、政府答辩 2027-02-01）。 2026-12-11 复查：水位 12-10 16:00 1,427.34 英尺（+0.34，持水阶段确认延续）；Stayton 浊度 3.01 NTU（三连升、距历史最高 3.28 仅差 0.27）；六站 12-07 批次浊度值已公布（2.56–10.2 NTU），更正 12-10“浊度全 NA”记录；Stout Creek 区间 1.2–4.4 FNU；法庭节点不变（开庭简报 2027-01-04、政府答辩 2027-02-01）；本周晚些时候山麓 1–3 英寸降雨或致浊度上冲。 2026-12-12 复查：水位 12-11 13:00 1,427.76 英尺（+0.32，连续三日上升、持水延续）；Stayton 浊度 12-11 5.34 NTU 创 41 天新高（四连升，仍低于 10 NTU 阈值）；六站无新批次（最新 12-07）；Stout Creek 风暴峰值 11.8 FNU 后回落至约 5 FNU；法庭节点不变，Corps 新闻稿 No. 26-037 未宣布回蓄；详情已更新。网页/官方路本轮无新评价；TheDyrt 45。 2026-12-13 复查：水位 12-12 13:00 1,427.54 英尺（24 小时 −0.23，三连升后首日转跌，仍高 1,425 目标约 2.54 英尺；下泄约 2,400 cfs）；Stayton 浊度 12-12 读数尚未发布，最新仍 12-11 的 5.34 NTU（41 天最高，低于 10 NTU 阈值）；六站无新批次（最新 12-07）；Stout Creek 12-11 晚回落至约 4.4 FNU；法庭节点不变，Corps 未宣布提前回蓄/暂停；详情已更新。本轮无新评价；TheDyrt 45。 2026-12-14 复查：水位 12-13 13:00 1,426.83 英尺（24 小时 −0.45，二连跌，仍高 1,425 目标约 1.83 英尺；下泄约 2,250 cfs；12-12 日值下修至 1,427.28）；Stayton 浊度 12-12、12-13 读数仍未发布，最新仍 12-11 的 5.34 NTU；六站无新批次（最新 12-07）；Stout Creek 12-12 日均约 3.9 FNU、晚间约 3.5；法庭节点不变，Corps 未宣布提前回蓄/暂停；详情已更新。本轮无新评价；TheDyrt 45。 2026-12-15 复查：水位 12-14 13:00 1,426.71 英尺（24 小时 +0.03，按修订后 12-13 日值 1,426.68 计，基本持平，仍高 1,425 目标约 1.71 英尺；下泄约 2,300–2,400 cfs）；Stayton 浊度 12-12 至 12-14 读数仍未发布，最新仍 12-11 的 5.34 NTU；六站 12-13 第七批已采、浊度/pH 待实验室；Stout Creek 12-13 日均约 3.5 FNU、晚间回升至约 4.5 FNU，12-14 无公布；法庭节点不变，Corps 未宣布提前回蓄/暂停；详情已更新。本轮无新评价；TheDyrt 45。 2026-12-16 复查：水位 12-15 16:00 1,426.86 英尺（24 小时 +0.32，12-14 日值修订为 1,426.54 记录低点后回升，仍高 1,425 目标约 1.86 英尺；下泄升至约 2,900 cfs、入湖约 2,000 cfs）；Stayton 浊度 12-12 至 12-15 读数仍未发布，最新仍 12-11 的 5.34 NTU；六站 12-13 第七批浊度/pH 仍待实验室；Stout Creek 12-14 日均约 4.4 FNU、晚间约 4.8 FNU，12-15 无公布；法庭节点不变，Corps 未宣布提前回蓄/暂停，持水两周期限约至 12-22；详情已更新。本轮无新评价；TheDyrt 45。 2026-12-17 复查：Corps 官员 12-16 预告因周末大气河流强降雨很可能 12-18 提前开始回蓄（持水约 11 天）、下周初可能回 1,450 英尺，已确认 spring Chinook 过坝（Statesman Journal 12-16 报道，正式新闻稿仍止于 12-10 No.26-037，按媒体预告口径）；水位 12-16 13:00 PST 1,426.43 英尺（−0.40/24h，记录新低，仍高 1,425 目标约 1.43 英尺）；下泄 12-15 晚约 3,100 cfs；Stayton 浊度 12-12 至 12-16 仍未发布，最新仍 12-11 的 5.34 NTU；六站 12-13 第七批浊度/pH 仍待实验室；Stout Creek 12-15 日均约 4.6 FNU，12-16 无公布；法庭节点不变；详情已更新。本轮无新评价；TheDyrt 45。 2026-12-18 复查：回蓄预告实测未兑现：水位 12-17 16:00 PST 1,425.35 英尺（−1.00/24h，记录低点，下泄 2,910>入湖 1,733 cfs）；12-17 地方电台称深放水已完成、开始蓄雨回蓄（称 1 月底前到 1,450，与官员下周初口径不一致），Corps 正式新闻稿未见 26-037 之后新稿（官网实时版查不了）；Stayton 12-12 至 12-16 已发布（3.21/3.19/4.27/3.83/4.04 NTU，最新 12-16 为 4.04，峰值仍 12-11 的 5.34）；六站 12-13 实验室浊度已补登（2.85–5.8 NTU）；Stout Creek 12-16 日均约 4.7 FNU；详情已更新。本轮无新评价；TheDyrt 45。 2026-12-19 复查：6/19 未开窗（12-19 再来）；水位转升回蓄兑现：12-18 16:00 PST 1,425.84 英尺（+0.51/24h）；Corps 新闻稿 No.26-039 已于 12-16 发布宣布深放水结束开始回蓄、预计 1 月底前到 1,450 英尺（昨日漏检更正）；Stayton 12-17/18 仍未发布（最新 12-16 为 4.04 NTU）；Stout Creek 12-17 日均约 3.8 FNU；详情已更新。本轮无新评价；TheDyrt 45。 2026-12-20 复查：6/19 首查 ALL 230/非 ADA 224（含 59 mooring）；水位回蓄加速：12-19 13:00 PST 1,430.57 英尺（24h +3.84，距 1,450 还差 19.43），Stayton 12-17/18/19 仍未发布（最新 12-16 为 4.04 NTU），Stout Creek 12-18 峰值约 8.3 FNU，详情已更新。本轮无新评价；TheDyrt 45。 2026-12-21 复查：6/19 现 ALL 223/非 ADA 217（−7）；6/20 首查 223/217；水位回蓄再加速：12-20 14:45 PST 1,439.15 英尺（滚动 24h +7.16，距 1,450 还差 10.85），Stout Creek 12-19 峰值约 30 FNU，Stayton 12-17 至 12-20 仍未发布，详情已更新。本轮无新评价。 2026-12-22 复查：6/19 现 ALL 222/非 ADA 216；6/20 现 222/216；6/21 首查 233/228；水位 12-21 14:00 PT 1,444.82 英尺（滚动 24h +5.16，距 1,450 还差 5.18），Stayton 缺口补齐：12-20 冲 10.1 NTU 记录新高、12-21 回落 5.11，详情已更新。本轮无新评价。 2026-12-23 复查：6/19 现 ALL 230/非 ADA 224；6/20 现 232/226；6/21 现 233/228；6/22 首查 229/224；水位 12-22 14:30 PT 1,448.27 英尺（滚动 24h +2.99，距 1,450 还差 1.73，未触及），Stayton 12-22 读数 3.87 NTU 继续回落，详情已更新。本轮无新评价。 2026-12-24 复查：6/19 现 ALL 228/非 ADA 222；6/20 现 235/229；6/21 现 233/228；6/22 现 226/221；6/23 首查 197/192；水位 12-23 16:00 PST 1,449.92 英尺（距 1,450 差 0.08，Corps 宣布回到约 1,450），Stayton 12-23 读数 5.99 NTU 反弹，详情已更新。本轮无新评价。 2026-12-25 复查：6/19 现 ALL 226/非 ADA 220；6/20 现 234/228；6/21 现 233/228；6/22 现 226/221；6/23 现 194/189；6/24 首查 187/182；水位 12-24 09:15 PT 1,450.18 英尺已回正常冬位，Statesman Journal Dec 24 报道深泄水结束、浊度全程多 <10 NTU，详情已更新。本轮无新评价。 2026-12-26 复查：6/19 现 ALL 223/非 ADA 217；6/20 现 234/228；6/21 现 233/228；6/22 现 226/221；6/23 现 194/189；6/24 现 165/161；6/25 首查 149/145；水位 12-25 13:00 PST 1,451.19 英尺续升，详情已更新。本轮无新评价。 2026-12-27 复查：6/19 现 ALL 217/非 ADA 211；6/20 现 231/225；6/21 现 230/225；6/22 现 220/215；6/23 现 188/183；6/24 现 157/153；6/25 现 147/143；6/26 首查 141/137。水位 12-26 15:00 PST 1,450.85 英尺回落。本轮无新评价。 2026-12-28 复查（ALL/非 ADA）：6/19 208/202、6/20 228/222、6/21 227/222、6/22 220/215、6/23 188/183、6/24 147/143、6/25 137/133、6/26 129/126。本轮无新评价。 水位 12-27 14:45 PST 1,450.84 英尺。 2026-12-29 复查（ALL/非 ADA）：6/19 200/194、6/20 222/216、6/21 226/221、6/22 220/215、6/23 188/183、6/24 147/143、6/25 137/133、6/26 129/126、6/27 183/180（首查/新放）。本轮无新评价。 水位 12-28 12:45 PST 1,450.04 英尺。 2026-12-30 复查（ALL/非 ADA）：6/19 199/193、6/20 222/216、6/21 226/221、6/22 220/215、6/23 188/183、6/24 145/141、6/25 121/117、6/26 113/110、6/27 179/176、6/28 176/173（首查/新放）。本轮无新评价。 6/25、6/26 各 -16（集中减少照实记录）；水位 12-29 14:15 PST 1,449.50 英尺。 2026-12-31 复查（ALL/非 ADA）：6/19 178/172、6/20 217/211、6/21 224/219、6/22 218/213、6/23 183/178、6/24 137/133、6/25 110/106、6/26 106/103、6/27 175/172、6/28 174/171、6/29 142/139（首查/新放）。本轮无新评价。 6/19 -21、6/25 -11（复查确认，连续快速减少照实记录）；水位 12-30 13:45 PST 1,450.04 英尺。 2027-01-01 复查（ALL/非 ADA）：6/19 171/165、6/20 211/205、6/21 218/213、6/22 212/207、6/23 177/172、6/24 132/128、6/25 102/98、6/26 98/95、6/27 165/162、6/28 166/163、6/29 134/131、6/30 98/95（正式入表）。本轮无新评价。 全列 -5 至 -10、6/27 -10 复查确认，连续快速减少照实记录；水位 12-31 14:00 PST 1,450.59 英尺。 2027-01-02 复查（ALL/非 ADA）：6/19 165/159、6/20 206/200、6/21 216/211、6/22 212/207、6/23 177/172、6/24 131/127、6/25 95/91、6/26 90/87、6/27 162/159、6/28 166/163、6/29 133/130、6/30 94/92、7/1 66/64（今晨放号首查入表）。本轮无新评价。 水位 2027-01-01 13:15 PST 1,450.78 英尺（USGS 14180500 provisional）。",
  },
  {
    campId: 48,
    reason: "俄勒冈 6 个月窗口未开",
    checkNote: "6 个月滚动（自然月到日，每日早 6 点上线）：6/19→2026-12-19、7/3→2027-01-03、8/7→2027-02-07、9/4→2027-03-04 起滚动开放 2026-12-07 复查：网页/官方路本轮无新评价；9 月 4 日防火禁令 12 月状态第 9 轮仍未确认。 2026-12-08 复查：网页/官方路本轮无新评价；防火禁令结论：不在生效中（镜像证据；直接官页实读仍待补）。 2026-12-09 复查：网页/官方路本轮无新评价；防火禁令结论：不在生效中（镜像证据；直接官网实读仍待补）。 2026-12-10 复查：网页/官方路本轮无新评价；禁火令已终核（不在生效中）。 2026-12-11 复查：网页/官方路本轮无新评价；TheDyrt Crooked River 26 / Deschutes 27。 2026-12-12 复查：网页/官方路本轮无新评价；TheDyrt Crooked River 26、Deschutes 27。 2026-12-13 复查：本轮无新评价；TheDyrt Crooked River 26、Deschutes 27。 2026-12-14 复查：本轮无新评价；TheDyrt Crooked River 26、Deschutes 27。 2026-12-15 复查：本轮无新评价；TheDyrt Crooked River 26、Deschutes 27。 2026-12-16 复查：本轮无新评价；TheDyrt Crooked River 26、Deschutes 27。 2026-12-17 复查：本轮无新评价；TheDyrt Crooked River 26、Deschutes 27。 2026-12-18 复查：本轮无新评价；TheDyrt Crooked River 26、Deschutes 27。 2026-12-19 复查：6/19 未开窗（12-19 再来）；本轮无新评价；TheDyrt Crooked 26、Deschutes 27。 2026-12-20 复查：6/19 首查 ALL 246/非 ADA 240（含 19 mooring）。本轮无新评价；TheDyrt Crooked 26、Deschutes 27。 2026-12-21 复查：6/19 现 ALL 246/非 ADA 240（不变）；6/20 首查 230/224。本轮无新评价。 2026-12-22 复查：6/19 现 ALL 244/非 ADA 238；6/20 现 228/222；6/21 首查 201/201。本轮无新评价。 2026-12-23 复查：6/19 现 ALL 245/非 ADA 239；6/20 现 229/223；6/21 现 223/217；6/22 首查 226/220。本轮无新评价。 2026-12-24 复查：6/19 现 ALL 245/非 ADA 239；6/20 现 228/222；6/21 现 222/216；6/22 现 222/216；6/23 首查 209/203。本轮无新评价。 2026-12-25 复查：6/19 现 ALL 237/非 ADA 231；6/20 现 227/221；6/21 现 221/215；6/22 现 220/214；6/23 现 207/201；6/24 首查 192/186。本轮无新评价。 2026-12-26 复查：6/19 现 ALL 234/非 ADA 228；6/20 现 224/218；6/21 现 218/212；6/22 现 217/211；6/23 现 204/198；6/24 现 187/181；6/25 首查 179/173；新博客 Dec 25 Tam-a-láu 步道文（非评价）。本轮无新评价。 2026-12-27 复查：6/19 现 ALL 232/非 ADA 226；6/20 现 222/216；6/21 现 218/212；6/22 现 218/212；6/23 现 201/195；6/24 现 185/179；6/25 现 170/164；6/26 首查 183/177。TheDyrt Crooked River 计数 27→26（疑删评）。本轮无新评价。 2026-12-28 复查（ALL/非 ADA）：6/19 224/218、6/20 214/208、6/21 212/206、6/22 215/209、6/23 200/194、6/24 178/172、6/25 161/155、6/26 174/168。本轮无新评价。 2026-12-29 复查（ALL/非 ADA）：6/19 224/218、6/20 214/208、6/21 208/202、6/22 211/205、6/23 197/191、6/24 173/167、6/25 156/150、6/26 167/161、6/27 211/206（首查/新放）。本轮无新评价。 2026-12-30 复查（ALL/非 ADA）：6/19 224/218、6/20 215/209、6/21 209/203、6/22 212/206、6/23 198/192、6/24 174/168、6/25 155/149、6/26 165/159、6/27 199/194、6/28 209/204（首查/新放）。本轮无新评价。 6/27 单日 -12（TENT 83→73、MOORING 8→6）。 2026-12-31 复查（ALL/非 ADA）：6/19 220/214、6/20 214/208、6/21 208/202、6/22 211/205、6/23 193/187、6/24 170/164、6/25 150/144、6/26 160/154、6/27 198/193、6/28 209/204、6/29 206/201（首查/新放）。本轮无新评价。 2027-01-01 复查（ALL/非 ADA）：6/19 218/212、6/20 214/208、6/21 208/202、6/22 211/205、6/23 192/186、6/24 169/163、6/25 149/143、6/26 159/153、6/27 197/192、6/28 208/203、6/29 204/199、6/30 186/181（正式入表）。本轮无新评价。 2027-01-02 复查（ALL/非 ADA）：6/19 212/206、6/20 213/207、6/21 208/202、6/22 211/205、6/23 192/186、6/24 169/163、6/25 144/138、6/26 154/148、6/27 197/192、6/28 208/203、6/29 204/199、6/30 184/179、7/1 167/162（今晨放号首查入表）。本轮无新评价。",
  },
  {
    campId: 29,
    reason: "Recreation.gov 分批放票，标准位未开",
    checkNote: "2026-11-26 复查：团体营位 2/3 号（$48/晚）6/26 新被订，7/3、7/10 已订满，7/17、7/24、8/7、8/14、8/21 可订（8/7、8/14、8/21 为本轮新增条目）；2027 预订季 6月26日–9月7日；A 环提前 6 个月、C 环 2 周、B 环 4 天放票（非 270 天）。6/19 不在预订季内、先到先得不可网订；标准位首次放号 2026-12-26 07:00 起（至 2027-06-26）；A 环放票日：7/3→2027-01-03、7/10→01-10、7/17→01-17、7/24→01-24（07:00 PST）；计划 08-13 两晚行程 A 环约 2027-02-13 开；2026-11-30 复查：团体位 8/7 已订满（从 8/7 周末条目移除、记入 soldOutWeekends），7/17、7/24、8/14、8/21 仍可订；标准位仍未放（页面提示 2026-12-26 再查）；风暴关闭已解除、现先到先得开放中; 2026-12-01 复查：团体位 2/3 号 7/3、7/10 已订满（soldOutWeekends 已有），7/31 可订（替补周末、无 BOOKING_WEEKENDS 条目）、8/28 可订（条目已加）；7/17、7/24、8/14、8/21 可订、8/7 订满均与 11-30 一致；标准位仍未放（页面提示 2026-12-26 再查）; 2026-12-02 复查：团体位实为 Recreation.gov 上单一一位“Site 2/3”（非 2、3 两位）；状态不变（7/3、7/10 订满，7/31、8/28 可订）；标准位仍未放（页面提示 2026-12-26 再查）; 2026-12-03 复查：团体位 2/3 号 6/26 季首日已订（补记入 soldOutWeekends，11-26 已知被订、当轮漏记）；8/7 已订满确认（8/5–7 已订）；7/17、7/24、7/31、8/14、8/21、8/28、9/4 可订（9/4 在季内、非计划周末，只列不订）；标准位仍未放（页面提示 2026-12-26 再查）；季 6/26–9/7 再确认; 2026-12-04 复查：团体位 2/3 号 8/14 新被订 (条目已删、记入 soldOutWeekends)；7/17、7/24、7/31、8/21、8/28、9/4 可订；6/26、7/3、7/10、8/7 订满不变；标准位仍未放 (页面提示 2026-12-26 再查)；季 6/26-9/7 再确认; 2026-12-05 复查：团体位 2/3 号各周六状态不变 (7/17、7/24、7/31、8/21、8/28、9/4 可订；6/26、7/3、7/10、8/7、8/14 订满)；标准位仍未放 (页面提示 2026-12-26 再查)；季 6/26-9/7 再确认 2026-12-06 复查：团体位 2/3 号 7/17、7/24、9/4 本轮报 Reserved（细节称 7/14–17 与 7/24–25 已订、9/6–8 才可订），与 12-03 至 12-05 三轮“这三天可订”矛盾，条目与 soldOut 本轮未改、下轮按到达日网格针对性复核 7/17、7/24、9/4；7/31、8/21、8/28 可订（其余已订或季外）；标准位仍未放（提示 2026-12-26 再查，季 6/26–9/7）。 2026-12-07 复查：团体位 2/3 号到达日网格确认：7/17、7/24、9/4 均 Reserved（7/17、7/24 条目已删、已记入 soldOutWeekends；9/4 本无条目、已记入 soldOutWeekends）；7/31、8/21、8/28 可订（8/21–30 十晚全可订）；标准位仍未放（提示 2026-12-26 再查，A 环 7/3 到达 2027-01-03 放；季 6/26–9/7）。 2026-12-08 复查：团体位 2/3 号到达日网格只一变化：7/31 现 Reserved（7/31 已记入 soldOutWeekends）；9/4 已补记入 soldOutWeekends（纠正 12-07 记录漏记，站上无条目）；标准位仍未放（提示 2026-12-26 再查，A 环 7/3 到达 2027-01-03 放；季 6/26–9/7）。 2026-12-09 复查：团体位 2/3 号到达日网格无变化（7/31 仍 Reserved）；标准位仍未放（提示 2026-12-26 再查，A 环 7/3 到达 2027-01-03 放；季 6/26–9/7）。 2026-12-10 复查：团体位实为单一“Site 2/3”（非两个独立行）；7/31 仍 Reserved，7/30–31 Reserved、7/26–29 与 8/1–4 可订；标准位仍未放（提示 2026-12-26 再查；季 6/26–9/7）。 2026-12-11 复查：团体位仍为单一“Site 2/3”；7/26–29 可订、7/30–31 Reserved、8/1–4 可订；标准位仍未放（提示 2026-12-26 再查；季 6/26–9/7）。 2026-12-12 复查：团体位 Site 2/3 不变（7/26–29 可订、7/30–31 Reserved、8/1–4 可订）；标准位仍未放（提示 2026-12-26 再查；季 6/26–9/7）。网页/官方路本轮无新评价；TheDyrt 57。 2026-12-13 复查：团体位 Site 2/3 不变（7/26–29 可订、7/30–31 Reserved、8/1–4 可订）；标准位仍未放（提示 2026-12-26 再查；季 6/26–9/7）。本轮无新评价；TheDyrt 57。 2026-12-14 复查：团体位 Site 2/3：7/26 新订（现 7/27–29 可订、7/26 与 7/30–31 Reserved、8/1–4 可订）；标准位仍未放（提示 2026-12-26 再查；季 6/26–9/7）；Olympic NPS 风暴关闭 Dec 10 更新补记入详情。本轮无新评价；TheDyrt 57。 2026-12-15 复查：团体位 Site 2/3 不变（7/27–29、8/1–4 可订，7/26 与 7/30–31 Reserved）；标准位仍未放（提示 2026-12-26 再查；季 6/26–9/7）；Olympic NPS 风暴关闭仍生效、无重开日期。本轮无新评价；TheDyrt 57。 2026-12-16 复查：团体位 Site 2/3 不变（7/27–29、8/1–4 可订）；标准位仍未放（提示 2026-12-26 再查；季 6/26–9/7）；Olympic 风暴关闭名单已解除 Hoh（条件页直读），详情已更新。本轮无新评价；TheDyrt 57。 2026-12-17 复查：团体位 Site 2/3 不变（7/27–29、8/1–4 可订）；标准位仍未放（提示 2026-12-26 再查；季 6/26–9/7）；条件页直读营地开放维持。本轮无新评价；TheDyrt 57。 2026-12-18 复查：团体位 2/3 不变（7/27–29、8/1–4 可订）；标准位提示 2026-12-26 再查不变；营地开放维持。本轮无新评价；TheDyrt 57。 2026-12-19 复查：团体位 2/3 可订日期扩大：7/18–22、7/27–29、8/1–4、8/8–12、8/22–26、8/29–31；7/24 条目已加回、移出 soldOutWeekends；标准位提示 2026-12-26 不变；营地开放维持。本轮无新评价；TheDyrt 57。 2026-12-20 复查：团体位新增可订 8/17–18（及 9/1–2），其余同昨日（7/24、8/21、8/28 条目不变）；标准位提示 2026-12-26 不变；营地开放维持。本轮无新评价；TheDyrt 57。 2026-12-21 复查：团体位可订日：7/18、19、23、24、29，8/3、8–12、15、17、18、21、22、31，9/1、2、6、7；8/28 团体位已不可订（条目删、记 soldOutWeekends），7/24、8/21 条目不变；标准位提示 2026-12-26 不变。本轮无新评价。 2026-12-22 复查：团体位可订日：7/18–22、27–29，8/8–12、17、18、22–26、29–31，9/1、2、6、7（抽查补核确认 7/23、7/24、8/3、8/15、8/21 不可订）；7/24、8/21 条目删、记 soldOutWeekends；标准位提示 2026-12-26 不变；Campground 行恢复列出、开放，详情已更新。本轮无新评价。 2026-12-23 复查：团体位可订日全表不变（7/18–22、27–29，8/8–12、17、18、22–26、29–31，9/1、2、6、7）；标准位提示 2026-12-26 不变；NPS 条件页 Dec 20 版未更新、开放维持。本轮无新评价。 2026-12-24 复查：团体位 Site 2/3 各周六（6/26–9/4）全部 Reserved，与站上可订日表（平日）不冲突；标准位提示 2026-12-26 不变；NPS 条件页 Dec 20 版未更新。本轮无新评价。 2026-12-25 复查：团体位 Site 2/3 季内周六（6/26–9/4）全部 Reserved；标准位提示 2026-12-26 不变；NPS 条件页 Dec 20 版。本轮无新评价。 2026-12-26 复查：团体位 Site 2/3 季内周六全部 Reserved；标准位提示 Check back Dec 26, 2026 不变（今晚 23:00 北京时间开 6/26 首日，下轮首查）；Mora Road 仍关。本轮无新评价。 2026-12-27 复查：6/26 标准位首查 Available 1 位（Site 1，A 环 accessible）；团体位 2/3 号各周六全 Reserved 不变。本轮无新评价（小红书 Rainforest 帖为马来西亚营地、无关）。 2026-12-28 复查：标准位 6/19 现 0、6/26 现 0（昨日 Site 1 accessible 今日已订）；团体位 2/3 号各周六全 Reserved（8/7、8/21、8/28 复核确认 Reserved，今晨 Available 系错位）。本轮无新评价。 2026-12-29 复查：标准位 6/26 现 0、6/27 现 0；团体位 2/3 号 11 周六全 Reserved。本轮无新评价。 2026-12-30 复查：标准位 6/27 现 0、6/28 现 0；团体位 2/3 号 11 周六全 Reserved。本轮无新评价。 2026-12-31 复查：标准位 6/28 现 0、6/29 现 0；团体位 2/3 号 11 周六全 Reserved。本轮无新评价。 2027-01-01 复查：标准位 6/29 现 0、6/30 现 0（昨探针 Site1 的 1 位已消失）；团体位 2/3 号 11 周六全 Reserved。本轮无新评价。 2027-01-02 复查：标准位 6/19–6/30 全 0、7/1 现 1（A 环 Site 1，B/C 环未放批）；团体位 2/3 号 11 周六全 Reserved，7/1 亦 Reserved。本轮无新评价（TheDyrt count 57→70 无新日期）。",
    soldOutWeekends: ["2027-07-03", "2027-07-10", "2027-08-07", "2027-06-26", "2027-08-14", "2027-07-17", "2027-07-31", "2027-09-04", "2027-08-28", "2027-07-24", "2027-08-21"],
  },
  {
    campId: 4,
    reason: "Recreation.gov 6 个月窗口未开",
    checkNote: "6 个月滚动（自然月到日，非 180 天）：6 月档期 2026-12-19 起、7 月 2027-01-03 起、8 月 2027-02-07 起、9 月 2027-03-04 起滚动开放，每天太平洋时间早 7 点放票；2026-11-30 复查（浏览器活页）：仍未开窗，“Availability is not released. Check back on December 07, 2026”；12/7 将放至 2027-06-07；季始 2027-05-28，旺季 06-22–09-13，$20; 2026-12-03 复查：仍未开窗，页面提示 Check back on December 07, 2026（与 11-30 一致）；12/7 将放至 2027-06-07; 2026-12-04 复查：仍未放，页面提示 Check back on December 07, 2026；12/7 23:00 GMT+8 放至 6/07；季 5/28-6/21 FCFS、6/22-9/13 旺季；A 环 FCFS、B-E 环 7 天提前; 2026-12-05 复查：仍未放，页面提示 Check back on December 07, 2026；12/7 23:00 GMT+8 放至 6/07 2026-12-06 复查：仍未放（提示 Check back on December 07, 2026）；明日 12-07 再查（放至 6/07）。 2026-12-07 复查：仍未放（提示 Check back on December 07, 2026）；今晚 23:00 GMT+8 放至 2027-06-07；可订旺季 2027-06-22–09-13（Peak），6/19、6/26、9/18、9/25 为季外先到先得；$20/晚；明日首查 Peak 首日 6/22。 2026-12-08 复查：今晚 23:00 GMT+8 放至 2027-06-08；Peak 首日 6/22 仍未放；Loop A（110 位）二次放票提示 Check back on 05/27/2027；可订旺季 6/22–9/13（Peak）、旺季外 5/28–6/21 与 9/14–10/12 先到先得、$20/晚。 2026-12-09 复查（重要更正）：6/8 到达日为先到先得（旺季 5/28–6/21 全园 FCFS）、无网订位；6/22 旺季首日放票改为 7 天提前：B–E 环 2027-06-15 22:00 GMT+8 查、Loop A 二次放票 2027-05-27 查；旧“Peak 首日 6/22 约 12-22”节点作废；可订旺季 6/22–9/13、旺季外 5/28–6/21 与 9/14–10/12 先到先得、$20/晚。 2026-12-10 复查：Seasons & Fees 页原话确认 FCFS 季 5/28–6/21、旺季 6/22–9/13、季末 FCFS 9/14–10/12；7 天档今日显示 2027-05-21 22:00 GMT+8 起放、放至 5/28——与 12-09 节点（B–E 环 2027-06-15、Loop A 2027-05-27）口径冲突，06-15/05-27 节点保留并标待复核；另 Advance Booking 档今日放至 2027-06-10；6/8 到达仍先到先得。 2026-12-11 复查：三档窗口口径冲突已解——7 天档、1 天档、Advance Booking 档是三个不同池，均指向 FCFS 季起点 2027-05-28：7 天档 2027-05-21 22:00 GMT+8 起放、放至 5/28，1 天档 2027-05-27 起放、放至 5/28，Advance Booking 档每日滚动（本轮放至 2027-06-11）；Seasons & Fees 不变（FCFS 5/28–6/21、旺季 6/22–9/13、季末 FCFS 9/14–10/12，各 $20）；12-10 的 06-15/05-27 待复核项关闭。 2026-12-12 复查：Advance Booking 放至 2027-06-12（\"On Sat, December 12th 2026, availability will be released through Sat, June 12th 2027.\"）；7 天档 2027-05-21、1 天档 2027-05-27 不变；FCFS 5/28–6/21。网页/官方路本轮无新评价；TheDyrt 61。 2026-12-13 复查：Advance Booking 放至 2027-06-13（前进 1 天）；7 天档 2027-05-21、1 天档 2027-05-27 不变。本轮无新评价；TheDyrt 61。 2026-12-14 复查：Advance Booking 放至 2027-06-14（前进 1 天）；7 天档 2027-05-21、1 天档 2027-05-27 不变；6/13–14 本身无 Available 位（季初先到先得）。本轮无新评价；TheDyrt 61。 2026-12-15 复查：Advance Booking 放至 2027-06-15（前进 1 天）；7 天档 2027-05-21、1 天档 2027-05-27 不变。本轮无新评价；TheDyrt 61。 2026-12-16 复查：今日数据仅 7 天/1 天档（开季 2027-05-28，7 天档 2027-05-21、1 天档 2027-05-27 不变），昨日「Advance 放至 2027-06-15」口径对不上、待核，不改站上口径。本轮无新评价；TheDyrt 61。 2026-12-17 复查：Advance 口径核清：有 6 个月 Advance 档（Seasons & Fees，滚动放至 2027-06-17），另 7 天/1 天档；季 FCFS 2027-05-28–06-21、Peak 06-22–09-13、FCFS 09-14–10-12，6/7–6/16 在 FCFS 期无 Advance 库存，首个 Peak 日 6/22 按规则约 2026-12-22 放（推断）。本轮无新评价；TheDyrt 61。 2026-12-18 复查：Advance 档滚动放至 2027-06-18；Peak 6/22–9/13，首个 Peak 日约 2026-12-22 放（推断）。本轮无新评价；TheDyrt 61。 2026-12-19 复查：Advance 档滚动放至 2027-06-19；Peak 6/22–9/13 不变。本轮无新评价；TheDyrt 61。 2026-12-20 复查：Advance 档滚动放至 2027-06-19，下次 12-20 放 6/20；FCFS 5/28–6/21 与 9/14–10/12、Peak 6/22–9/13 不变，首个 Peak 日 6/22 约 12-22 放（推断）。本轮无新评价；TheDyrt 61。 2026-12-21 复查：6 月无 Available，Not Reservable 至 2027-06-21、NYR 自 6/22 起（Advance 边界推进，Peak 首日 6/22 约 12-22 放，推断）。本轮无新评价。 2026-12-22 复查：6 月无 Available，Not Reservable 至 2027-06-24、NYR 自 6/25 起（Peak Jun 22–Sep 13，6 个月窗口）。本轮无新评价。 2026-12-23 复查：6 月无 Available，Not Reservable 至 2027-06-24、NYR 自 6/25 起，与昨日一致。本轮无新评价。 2026-12-24 复查：6/19–6/28 抽查仍 First Come First Serve，无新放票提示。本轮无新评价。 2026-12-25 复查：无新提示（6/1–6/24 Not Reservable/FCFS，6/25 起 NYR）。本轮无新评价。 2026-12-26 复查：无放号提示（采样位 FF 先到先得）。本轮无新评价。 2026-12-27 复查：6/26 Available 1 位，无新放号提示。本轮无新评价。 2026-12-28 复查：6/19 现 0、6/26 现 0（7 天档 NYR）。本轮无新评价。 2026-12-29 复查：6/19 现 0、6/26 现 0、6/27 现 2（首查/新放）。本轮无新评价。 2026-12-30 复查：6/19 现 0、6/26 现 0、6/27 现 0（昨日 2 位已被订）、6/28 现 2（E008、E013，首查/新放）。本轮无新评价。 2026-12-31 复查：6/19 现 0、6/26 现 0、6/27 现 0、6/28 现 1（E013，E008 已被订）、6/29 现 0（首查/新放）。本轮无新评价。 2027-01-01 复查：6/19、6/26–6/30 全现 0（昨 6/28 的 E013 已消失）。本轮无新评价。 2027-01-02 复查：6/19、6/20、6/21 现 0，6/22 现 2（D014、E006），6/23–6/29 现 0，6/30 现 1（E027 新出现），7/1 现 0（今晨放号的 13 位全被订）。本轮无新评价。",
  },
  {
    campId: 11,
    reason: "Recreation.gov 6 个月窗口未开",
    checkNote: "A/B Loop 6 个月滚动未开（C/D 提前 2 周、E/F 提前 4 天）；6 月档期 2026-12-19 起滚动开放；2026-11-30 复查：NPS Alerts 直读——11/28 解除后、11/30 因强风再次临时关闭（Recreation.gov 页仍只显示先到先得提示，两页口径不一致，以 NPS Alerts 为准）；预订季 2027-05-18–09-21；A/B 环 6 个月（已放 2027-05-18–05-29）、C/D 环 2 周、E/F 环 4 天；夏季周六未开窗; 2026-12-04 复查：仍未放；分环已确认 (A/B 6 个月、C/D 2 周、E/F 4 天)；已放至 2027-06-03；季 5/18-9/21; 2026-12-05 复查：6/4 周五已放出，A/B 环 48 可订、32 已订；C/D/E/F 环 65 位仍 NR，6 位不可订；6/5 周六未放、今晚 23:00 北京时间放；季 5/18-9/21 2026-12-06 复查：6/5 周六首查 54 位（A 环 42、B 环 12；26 号已订；C/D/E/F 环仍 NR）；季 5/18–9/21/2027（NPS Conditions 页 2026-12-06 首次改为 2027 年版，与站上一致）；下一放出 6/6。 2026-12-07 复查：6/5 周六 54–49 位（A 环 37、B 环 12）；6/6 53 位；季 5/18–9/21/2027。 2026-12-08 复查：6/5 周六 49 位（与昨日一致）；6/6 53 位；季 5/18–9/21/2027。 2026-12-09 复查：6/5 周六 44 位（基线 49，−5）；6/6 53 位；季 5/18–9/21/2027。 2026-12-10 复查：6/5 周六 39 位（基线 44，−5）；6/6 52 位；6/7 51 位；季 5/18–9/21/2027。 2026-12-11 复查：6/5 周六 38 位（−1）；6/6 51 位（−1）；6/7 50 位（−1）；C/D、E/F 环尚未放出；A018 Not Available；季 5/18–9/21/2027。 2026-12-12 复查：6/5 38、6/6 52（+1）、6/7 50、6/8 53；C/D（2 周）、E/F（4 天）环未放；A018 Not Available；季 5/18–9/21。网页/官方路本轮无新评价；TheDyrt 114。 2026-12-13 复查：6/5 38、6/6 52、6/7 50、6/8 53、6/9 54、6/10 55、6/11 49、6/12 51；C/D（2 周）、E/F（4 天）环未放；季 5/18–9/21。本轮无新评价；TheDyrt 114。 2026-12-14 复查：6/5 38、6/6 52、6/7 50、6/8 53、6/9 54、6/10 55、6/11 49、6/12 48、6/13 新放 54；C/D（2 周）、E/F（4 天）环未放；季 5/18–9/21；Olympic NPS 风暴关闭 Dec 10 更新补记入详情。本轮无新评价；TheDyrt 114。 2026-12-15 复查：6/5 38、6/6 53、6/7 51、6/8 52、6/9 53、6/10 54、6/11 47、6/12 45、6/13 54、6/14 新放 55；C/D（2 周）、E/F（4 天）环未放；季 5/18–9/21；Olympic 风暴关闭仍生效。本轮无新评价；TheDyrt 114。 2026-12-16 复查：6/6 51、6/7 49、6/8 50、6/9 52、6/10 54、6/11 45、6/12 43、6/13 52、6/14 50、6/15 新放 47；C/D（2 周）、E/F（4 天）环未放；季 5/18–9/21；Olympic 条件页直读已重开（警示镜像未同步），详情已更新。本轮无新评价；TheDyrt 114。 2026-12-17 复查：6/7 49、6/8 50、6/9 52、6/10 53、6/11 42、6/12 38、6/13 48、6/14 47、6/15 42、6/16 新放 39；C/D（2 周）、E/F（4 天）环未放；季 5/18–9/21；条件页直读开放维持。本轮无新评价；TheDyrt 114。 2026-12-18 复查：6/7 49、6/8 50、6/9 52、6/10 53、6/11 42、6/12 38、6/13 48、6/14 47、6/15 42、6/16 37、6/17 新放 37；C/D、E/F 环未放；营地开放维持。本轮无新评价；TheDyrt 114。 2026-12-19 复查：6/13–6/17 各 −2/−3/−4/−1/−4，6/18 新放 16；6/19 未放；营地开放维持。本轮无新评价；TheDyrt 114。 2026-12-20 复查：6/19 首查 9 位；6/7–6/18 逐日 48、49、50、51、40、34、44、41、35、35、32、10；营地开放维持。本轮无新评价；TheDyrt 114。 2026-12-21 复查：6/19 现 5（−4）；6/20 首查 18。本轮无新评价。 2026-12-22 复查：6/19 现 4（−1）；6/20 现 13（−5）；6/21 首查 19。本轮无新评价。 2026-12-23 复查：6/19 现 1；6/20 现 13；6/21 现 16；6/22 首查 15。本轮无新评价。 2026-12-24 复查：6/19 现 1；6/20 现 13；6/21 现 15；6/22 现 13；6/23 首查 19。本轮无新评价。 2026-12-25 复查：6/19 现 1；6/20 现 11；6/21 现 14；6/22 现 13；6/23 现 18；6/24 首查 13。本轮无新评价。 2026-12-26 复查：6/19 现 1；6/20 现 10；6/21 现 14；6/22 现 13；6/23 现 17；6/24 现 12；6/25 首查 16。本轮无新评价。 2026-12-27 复查：6/19 现 1；6/20 现 10；6/21 现 13；6/22 现 13；6/23 现 16；6/24 现 11；6/25 现 5；6/26 首查 9（A 环 9、B 环 0）。本轮无新评价。 2026-12-28 复查：6/19 3、6/20 11、6/21 13、6/22 12、6/23 15、6/24 9、6/25 0、6/26 4。本轮无新评价。 6/26 拆分 A 环 4、B 环 0。 2026-12-29 复查：6/19 1、6/20 9、6/21 10、6/22 9、6/23 13、6/24 8、6/25 0、6/26 2、6/27 15（首查/新放）。本轮无新评价。 6/26 拆分 A 环 2（A062、A066）、B 环 0；6/27 A 环 15、B 环 0。 2026-12-30 复查：6/19 1、6/20 9、6/21 10、6/22 9、6/23 13、6/24 8、6/25 0、6/26 2、6/27 15、6/28 0（首查/新放）。本轮无新评价。 6/27 拆分 A 环 15、B 环 0；6/28 首查 A 环 0（61 位 Reserved）、B 环 0，C–F 环未放批。 2026-12-31 复查：6/19 1、6/20 9、6/21 10、6/22 8、6/23 10、6/24 7、6/25 0、6/26 2、6/27 14、6/28 0、6/29 0（首查/新放）。本轮无新评价。 6/28、6/29 拆分 A 环 0（61 位 Reserved）、B 环 0，C–F 环未放批。 2027-01-01 复查：6/19 1、6/20 10、6/21 10、6/22 8、6/23 8、6/24 6、6/25 0、6/26 1、6/27 11、6/28 0、6/29 0、6/30 0（正式入表）。本轮无新评价。 6/28–6/30 拆分 A 环 0、B 环 0，C–F 环未放批；6/20 回补 +1（9→10）。 2027-01-02 复查：6/19 1、6/20 10、6/21 9、6/22 8、6/23 7、6/24 5、6/25 0、6/26 1、6/27 11、6/28 0、6/29 0、6/30 0、7/1 0（今晨放号首查入表）。本轮无新评价。 6/28–7/1 拆分 A 环 0、B 环 0，C–F 环未放批；7/1 的 10 位全被订。",
  },
  {
    campId: 17,
    reason: "Recreation.gov 6 个月窗口未开",
    checkNote: "6 个月滚动（自然月到日，非 180 天）：6 月档期 2026-12-19 起、7 月 2027-01-03 起、8 月 2027-02-07 起、9 月 2027-03-04 起滚动开放，每天太平洋时间早 7 点放票；2026-11-30 复查：仍未开窗，已放 2027-05-23–05-29；季 2027-05-23–10-13；$30–$120; 2026-12-03 复查：仍未开窗；标准 6 个月滚动、无特别公告；已开至至少 2027-06-01；6/19 于 12-19 开; 2026-12-04 复查：仍未放；已放至 2027-06-03，6/4 于今晚 23:00 GMT+8 放；季 5/23-10/13；6/19 于 12-19 开; 2026-12-05 复查：6/4 周五已放出，38 营位可订 (003、004、006、007、008、033、037、039、041、053 已订)，另 2 日用位可订；6/5 周六未放、今晚 23:00 北京时间放；季 5/23-10/13 2026-12-06 复查：6/5 周六首查过夜 36 位（已订 003、004、006、007、008、016、033、037、039、041、043、053 号；含日间 PS1 则 37）；季 5/23–10/13；下一放出 6/6。 2026-12-07 复查：6/5 周六 36–34 位；6/6 过夜 44 位；季 5/23–10/13。 2026-12-08 复查：6/5 周六 34–28 位（过夜 29 位，含日间位）；6/6 过夜 44 位；季 5/23–10/13。 2026-12-09 复查：6/5 周六 28 位（基线 33，−5）；6/6 39 位；季 5/23–10/13。 2026-12-10 复查：6/5 周六 29 位（基线 28，+1 回补）；6/6 41 位；6/7 39 位；季 5/23–10/13。 2026-12-11 复查：6/5 周六 26 位（−3）；6/6 39 位（−2）；6/7 39 位（不变）；季 5/23–10/13。 2026-12-12 复查：6/5 26、6/6 39、6/7 39、6/8 41。网页/官方路本轮无新评价；TheDyrt 区域列表 54（营地页 slug 仍 404）。 2026-12-13 复查：6/5 26、6/6 39、6/7 39、6/8 41、6/9 41、6/10 41、6/11 28、6/12 28。本轮无新评价；TheDyrt 区域列表 54（营地页 slug 仍 404）。 2026-12-14 复查：6/5 25、6/6 39、6/7 39、6/8 40、6/9 40、6/10 39、6/11 27、6/12 27、6/13 新放 35。本轮无新评价；TheDyrt 区域列表 54（营地页 slug 仍 404）。 2026-12-15 复查：6/5 24、6/6 39、6/7 39、6/8 40、6/9 40、6/10 39、6/11 25、6/12 25、6/13 33、6/14 新放 38。本轮无新评价；TheDyrt 区域列表 54（营地页 slug 仍 404）。 2026-12-16 复查：6/6 39、6/7 39、6/8 40、6/9 40、6/10 39、6/11 23、6/12 23、6/13 33、6/14 37、6/15 新放 34。本轮无新评价；TheDyrt 区域列表 54（营地页 slug 仍 404）。 2026-12-17 复查：6/7 37、6/8 38、6/9 37、6/10 36、6/11 19、6/12 19、6/13 30、6/14 35、6/15 33、6/16 新放 35。本轮无新评价；TheDyrt 区域列表 54（营地页 slug 仍 404）。 2026-12-18 复查：6/7 37、6/8 38、6/9 37、6/10 36、6/11 18、6/12 18、6/13 29、6/14 35、6/15 32、6/16 34、6/17 新放 21。本轮无新评价；TheDyrt 区域列表 54。 2026-12-19 复查：6/17 现 20，6/18 新放 19；6/19 未放。本轮无新评价；TheDyrt 区域列表 54。 2026-12-20 复查：6/19 首查 13 位；6/7–6/18 逐日 40、41、40、39、18、18、30、36、32、34、15、14（6/7–10 +3 疑基线计数差；6/17、6/18 各 −5）。本轮无新评价；TheDyrt 区域列表 54。 2026-12-21 复查：6/19 现 12（−1）；6/20 首查 28。本轮无新评价。 2026-12-22 复查：6/19 现 12（不变）；6/20 现 25（−3）；6/21 首查 25。本轮无新评价。 2026-12-23 复查：6/19 现 10；6/20 现 25；6/21 现 24；6/22 首查 22。本轮无新评价。 2026-12-24 复查：6/19 现 10；6/20 现 25；6/21 现 24；6/22 现 21；6/23 首查 19。本轮无新评价。 2026-12-25 复查：6/19 现 9；6/20 现 23；6/21 现 22；6/22 现 21；6/23 现 18；6/24 首查 18。本轮无新评价。 2026-12-26 复查：6/19 现 9；6/20 现 23；6/21 现 22；6/22 现 21；6/23 现 18；6/24 现 18；6/25 首查 10。本轮无新评价。 2026-12-27 复查：6/19 现 9；6/20 现 22；6/21 现 21；6/22 现 21；6/23 现 18；6/24 现 17；6/25 现 7；6/26 首查 7。本轮无新评价。 2026-12-28 复查：6/19 7、6/20 21、6/21 19、6/22 20、6/23 18、6/24 17、6/25 6、6/26 6。本轮无新评价。 2026-12-29 复查：6/19 7、6/20 21、6/21 19、6/22 20、6/23 18、6/24 17、6/25 5、6/26 5、6/27 18（首查/新放）。小红书新帖（杰宝大王，2026-12-28）《小众的chilling之地Trillium Lake》已入详情。 2026-12-30 复查：6/19 5、6/20 22、6/21 20、6/22 21、6/23 20、6/24 19、6/25 4、6/26 3、6/27 16、6/28 17（首查/新放）。本轮无新评价。 2026-12-31 复查：6/19 2、6/20 21、6/21 20、6/22 21、6/23 20、6/24 19、6/25 2、6/26 1、6/27 14、6/28 15、6/29 14（首查/新放）。本轮无新评价。 2027-01-01 复查：6/19 1、6/20 21、6/21 19、6/22 20、6/23 19、6/24 19、6/25 2、6/26 1、6/27 14、6/28 15、6/29 14、6/30 14（正式入表）。本轮无新评价。 2027-01-02 复查：6/19 1、6/20 18、6/21 17、6/22 19、6/23 21、6/24 21、6/25 2、6/26 1、6/27 14、6/28 15、6/29 14、6/30 11、7/1 8（今晨放号首查入表）。本轮无新评价。",
  },
  {
    campId: 18,
    reason: "Recreation.gov 6 个月窗口未开",
    checkNote: "分批放票：A/B/E 环提前 6 个月、C 环 2 周、D 环 4 天（自然月到日）；6 月档期 2026-12-19 起滚动开放，每天太平洋时间早 7 点放票；9/25 季外先到先得；2026-11-30 复查：现先到先得季（2026 年 9 月下旬至 2027 年 5 月中），但 NPS Alerts 11/30 仍显示 Mora 路+营地因来袭风暴关闭（与 Recreation.gov 页面的先到先得开放提示不一致，以 NPS Alerts 为准，待下轮复核）；预订季 2027-05-21–09-21；A/B/E 环 6 个月（已放 2027-05-21–05-29）、C 环 2 周、D 环 4 天；$24/$48；夏季周六未开窗; 2026-12-03 复查：仍未开窗；分环窗口已确认（A/B/E 环 6 个月、C 环 2 周、D 环 4 天），A/B/E 环 2027-05-21–30 已可订，C 环（39–57 号）、D 环（58–81 号）NR；设施警示：2026 年 9 月末至 2027 年 5 月中先到先得；6/19 的 6 个月列 12-19 开；预订季 2027-05-21–09-21; 2026-12-04 复查：仍未放；分环已确认 (A/B/E 6 个月、C 2 周、D 4 天)；已放至 2027-06-03；团体 91 号已可订 9/4-13；季 5/21-9/21; 2026-12-05 复查：6/4 周五已放出，42 可订 (1、11、25、82 已订)；C/D 环 (39-81) 仍 NR；6/5 周六未放、今晚 23:00 北京时间放；季 5/21-9/21 2026-12-06 复查：6/5 周六首查 44 位（A/B/E 环；1、82 号已订；C/D 环仍 NR）；季 5/21–9/21/2027（NPS Conditions 页 2026-12-06 首次改为 2027 年版，与站上一致）；下一放出 6/6。 2026-12-07 复查：6/5 周六 44–40 位；6/6 40 位；季 5/21–9/21/2027。 2026-12-08 复查：6/5 周六 40–39 位；6/6 40 位；季 5/21–9/21/2027。 2026-12-09 复查：6/5 周六 39 位（基线 40，−1）；6/6 40 位；季 5/21–9/21/2027。 2026-12-10 复查：6/5 周六 38 位（基线 39，−1）；6/6 39 位；6/7 39 位；季 5/21–9/21/2027。 2026-12-11 复查：6/5 周六 38 位（不变）；6/6 38 位（−1）；6/7 38 位（−1）；C/D 环尚未放出；季 5/21–9/21/2027。 2026-12-12 复查：6/5 38、6/6 37（−1）、6/7 37（−1）、6/8 35；C 环（2 周）、D 环（4 天）未放；季 5/21–9/21。网页/官方路本轮无新评价；TheDyrt 57。 2026-12-13 复查：6/5 37、6/6 37、6/7 37、6/8 34、6/9 40、6/10 44、6/11 43、6/12 41；C 环（2 周）、D 环（4 天）未放；季 5/21–9/21。本轮无新评价；TheDyrt 57。 2026-12-14 复查：6/5 37、6/6 37、6/7 37、6/8 34、6/9 40、6/10 44、6/11 42、6/12 41、6/13 新放 40；C 环（2 周）、D 环（4 天）未放；季 5/21–9/21；Olympic NPS 风暴关闭 Dec 10 更新补记入详情。本轮无新评价；TheDyrt 57。 2026-12-15 复查：6/5 36、6/6 37、6/7 37、6/8 34、6/9 39、6/10 44、6/11 41、6/12 40、6/13 38、6/14 新放 41；C 环（2 周）、D 环（4 天）未放；季 5/21–9/21；Olympic 风暴关闭仍生效。本轮无新评价；TheDyrt 57。 2026-12-16 复查：6/6 37、6/7 37、6/8 34、6/9 39、6/10 44、6/11 41、6/12 40、6/13 38、6/14 38、6/15 新放 38；C 环（2 周）、D 环（4 天）未放；季 5/21–9/21；Olympic 风暴关闭仍生效、无重开日期。本轮无新评价；TheDyrt 57。 2026-12-17 复查：6/7 37、6/8 34、6/9 39、6/10 44、6/11 41、6/12 40、6/13 38、6/14 38、6/15 37、6/16 新放 39；C 环（2 周）、D 环（4 天）未放；季 5/21–9/21；营地风暴关闭仍生效，Mora Road 已恢复车辆通行，详情已更新。本轮无新评价；TheDyrt 57。 2026-12-18 复查：6/7 37、6/8 34、6/9 39、6/10 44、6/11 41、6/12 40、6/13 38、6/14 38、6/15 37、6/16 37、6/17 新放 36；C、D 环未放；营地仍关闭、Mora Road 通行维持。本轮无新评价；TheDyrt 57。 2026-12-19 复查：6/11、6/12、6/13、6/17 各 −1，6/18 新放 37；营地仍关闭、Mora Road 通维持。本轮无新评价；TheDyrt 57。 2026-12-20 复查：6/19 首查 32 位；6/7–6/18 逐日 37、34、39、44、40、39、37、38、37、37、34、33；Mora Road 12/18 晚滑坡关闭（车辆+行人全关，Rialto Beach 通道断），营地仍临时关闭无重开日，详情已更新。本轮无新评价；TheDyrt 57。 2026-12-21 复查：6/19 现 31（−1）；6/20 首查 34；营地已重开（NPS 条件页现行版「is currently open」，昨日临时关闭口径作废），Mora Road 滑坡关闭维持、Rialto Beach 通道仍断，详情已更新。本轮无新评价。 2026-12-22 复查：6/19 现 31（不变）；6/20 现 33（−1）；6/21 首查 38；营地重开维持，Mora Road 滑坡关闭维持。本轮无新评价。 2026-12-23 复查：6/19 现 30；6/20 现 32；6/21 现 36；6/22 首查 40；营地重开维持，Mora Road 滑坡关闭维持。本轮无新评价。 2026-12-24 复查：6/19 现 30；6/20 现 31；6/21 现 35；6/22 现 40；6/23 首查 38；Mora Road 滑坡关闭维持。本轮无新评价。 2026-12-25 复查：6/19 现 30；6/20 现 31；6/21 现 35；6/22 现 40；6/23 现 36；6/24 首查 35；Mora Road 滑坡关闭维持。本轮无新评价。 2026-12-26 复查：6/19 现 30；6/20 现 31；6/21 现 35；6/22 现 40；6/23 现 36；6/24 现 35；6/25 首查 34；Mora Road 滑坡关闭维持、未重开。本轮无新评价。 2026-12-27 复查：6/19 现 31；6/20 现 32；6/21 现 34；6/22 现 39；6/23 现 35；6/24 现 33；6/25 现 33；6/26 首查 39（A31 B1 E7）。Mora Road 仍关。本轮无新评价。 2026-12-28 复查：6/19 31、6/20 32、6/21 34、6/22 39、6/23 35、6/24 33、6/25 32、6/26 38。本轮无新评价。 6/26 拆分 A19 B13 E6；Mora Road 仍关。 2026-12-29 复查：6/19 28、6/20 31、6/21 33、6/22 39、6/23 35、6/24 33、6/25 32、6/26 36、6/27 34（首查/新放）。本轮无新评价。 6/26 拆分 A18 B13 E5；6/27 A18 B12 E4；Mora Road 仍关。 2026-12-30 复查：6/19 27、6/20 30、6/21 33、6/22 39、6/23 35、6/24 33、6/25 32、6/26 35、6/27 33、6/28 30（首查/新放）。本轮无新评价。 6/27 拆分 A18 B12 E3；6/28 A15 B10 E5；Mora Road 仍关。 2026-12-31 复查：6/19 26、6/20 30、6/21 33、6/22 39、6/23 36、6/24 33、6/25 29、6/26 31、6/27 30、6/28 28、6/29 24（首查/新放）。本轮无新评价。 6/28 拆分 A14 B10 E4；6/29 A15 B9 E0，C/D 环未放批；Mora Road 仍关。 2027-01-01 复查：6/19 26、6/20 30、6/21 33、6/22 39、6/23 36、6/24 33、6/25 28、6/26 31、6/27 30、6/28 27、6/29 23、6/30 24（正式入表）。本轮无新评价。 6/28 拆分 A14 B9 E4；6/29 A15 B8 E0；6/30 A16 B8 E0，C/D 环未放批；Mora Road 仍关。 2027-01-02 复查：6/19 24、6/20 29、6/21 33、6/22 39、6/23 35、6/24 31、6/25 25、6/26 29、6/27 29、6/28 25、6/29 22、6/30 19、7/1 8（今晨放号首查入表）。本轮无新评价。 6/28 拆分 A13 B8 E4；6/29 A15 B7 E0；6/30 A14 B5 E0；7/1 A5 B3 E0，C/D 环未放批；Mora Road 仍关。",
  },
  {
    campId: 23,
    reason: "Recreation.gov 12 个月滚动已开，7/1–9/27 可订",
    checkNote: "12 个月滚动（Recreation.gov Seasons and Fees 页，2026-11-22 核实；原“6 个月滚动”有误）；2027 季 2027-07-01–09-27（2026-11-23 官方季表核实：6/1 开季先到先得、7/1 起可订、9/27 闭季；2026-11-25 复查：7/10 RV 可订 83→82、7/17 88→87、8/21 90→89，其余周末计数不变；季表复核仍挂起（文本抓取未见，需浏览器活页复核））；7/3–8/21 现查 RV 可订 59–94 位/周六（7/31 78、8/28 88、9/4 82、9/11 74、9/18 87、9/25 94，2026-11-24 计数）；6/1–7/1 先到先得；电位 17 个（B10、C5、C27、C28、F15–F18、F20、F21、F23–F29），水电全接驳 4 个（B10、C5、C27、C28）；费率 RV 无接驳 $40、电位 $55/$65（另有一说 $38，疑为帐篷位价，RV 行保持 $40）；2026-11-26 复查：7/3 RV 59→58（电位 0）、7/10 82 不变（电位 8：C27、F18、F20、F21、F24、F25、F26、F27；B10 已出）、7/17 87→84（电位 C28、F15、F16 已出）、7/24 77、8/7 85、8/14 66、8/21 89 不变（电位 F23 已出）；8/28 88、9/4 82→81、9/11 74、9/18 87→86、9/25 94；2026-11-30 复查（浏览器活页）：季表已核实（纠正本条“季表复核仍挂起”）：12 个月滚动、6/1–7/1 先到先得、7/1–9/27 可订、9/27 闭季；全场可订总数（含帐篷位）7/3 151、7/10 195、7/17 196、7/24 185、8/7 201、8/14 183、8/21 209、8/28 204、9/4 194、9/11 189、9/18 205、9/25 213；站上 RV 位计数口径不同（RV 位总数 94），RV 位数本次未直接改、待下轮按 RV 口径重查；费率 6 月 RV 无电 $38、旺季 $40，RV 有电 $50–$59/$55–$65；NPS 页自相矛盾（closed list 闭季 10/7/2026–6/5/2027 vs 同页 A/B 环先到先得残留表述），以 closed list 为准记冬季闭季，2027 季日期不受影响；6/19、6/26 确认为先到先得; 2026-12-02 复查：RV/总可订 7/3 59/153、7/10 80/194、7/17 81/195、7/24 73/182、7/31 78/193（12-01 数，本轮漏计、下轮补）、8/7 85/201、8/14 66/183、8/21 89/209、8/28 88/204、9/4 79/194、9/11 73/189、9/18 86/205、9/25 92/213；可订季至 9/27 已确认; 2026-12-03 复查：RV/总可订 7/17 82/195（站上 RV 81，已改）、7/24 73/181（站上总数 184，已改），其余周六与 12-02 一致；7/31 78/193 已核实（12-01 数属实，漏计补记关闭）；可订季至 9/27 再确认; 2026-12-04 复查：RV/总可订 7/3 59/153、7/10 80/194、7/17 82/195、7/24 73/181、7/31 77/192、8/7 85/201、8/14 65/183、8/21 89/209、8/28 88/204、9/4 79/194、9/11 73/189、9/18 87/206、9/25 92/213；6/19、6/26 先到先得再确认；7/31 RV 与总数各 -1、8/14 RV -1、9/18 RV 与总数各 +1 (退订回补)；可订季至 9/27 再确认 2026-12-05 复查：RV/总可订 7/3 59/151、7/10 80/194、7/17 81/194、7/24 73/181、7/31 77/192、8/7 85/201、8/14 66/183、8/21 89/208、8/28 88/204、9/4 79/194、9/11 73/189、9/18 87/206、9/25 92/213；6/19、6/26 先到先得；可订季至 9/27。 2026-12-06 复查：全场可订总数 7/3 151、7/10 194、7/17 194（RV 81）、7/24 179、7/31 192、8/7 201、8/14 183（RV 66）、8/21 208、8/28 204、9/4 194、9/11 189、9/18 206、9/25 213；7/24 总数 181→179（其余与 12-05 一致）；6/19、6/26 先到先得；可订季至 9/27；结构口径（12-01，错位段落自 2 号 checkNote 移回）：全场 215 个可订命名位、RV 94、电位 17、pull-through 17。 2026-12-07 复查：全场可订总数 7/3 149、7/10 192、7/17 192、7/24 178、7/31 190、8/7 199、8/14 181、8/21 206、8/28 202、9/4 192、9/11 187、9/18 204、9/25 211（各较 12-06 减 1–2 位，均未订满）；6/19、6/26 先到先得；可订季至 9/27。 2026-12-08 复查：全场可订总数 7/3 151、7/10 192、7/17 194、7/24 179、7/31 192、8/7 200、8/14 182、8/21 208、8/28 204、9/4 194、9/11 187、9/18 206、9/25 213（各较 12-07 增 0–2 位，均为退订回补、未订满）；6/19、6/26 先到先得；可订季至 9/27。 2026-12-09 复查：全场可订总数 7/3 150、7/10 192、7/17 194、7/24 179、7/31 191、8/7 201、8/14 182、8/21 208、8/28 204、9/4 194、9/11 187、9/18 206、9/25 213（7/3、7/31 各 −1，8/7 +1 退订回补）；6/19、6/26 先到先得；可订季至 9/27。 2026-12-10 复查：全场可订总数 7/3 147、7/10 190、7/17 192、7/24 177、7/31 189、8/7 199、8/14 180、8/21 205、8/28 202、9/4 192、9/11 184、9/18 204、9/25 211（13 个周六各 −2/−3）；6/19、6/26 先到先得；可订季至 9/27。 2026-12-11 复查：全场可订总数 7/3 149、7/10 192、7/17 194、7/24 179、7/31 191、8/7 201、8/14 182、8/21 207、8/28 204、9/4 194、9/11 185、9/18 206、9/25 213（13 个周六齐涨 +2、9/11 +1；与 12-10 的齐跌 −2/−3 相反，疑两站点状态翻转、下轮盯）；6/19、6/26 先到先得；可订季至 9/27。 2026-12-12 复查：总数 7/3 149、7/10 192、7/17 194、7/24 176（−3）、8/7 201、8/14 182、8/21 207、8/28 204、9/4 193（−1）、9/11 185、9/18 205（−1）、9/25 211（−2）、7/31 190（−1）；昨日齐涨 +2 未延续（8 格持平、5 格下跌、净 −8）；季至 9/27，6/19、6/26 先到先得。网页/官方路本轮无新评价；TheDyrt 91。 2026-12-13 复查：总数 7/3 150（+1）、7/10 192、7/17 194、7/24 179（+3）、7/31 191（+1）、8/7 201、8/14 182、8/21 207、8/28 204、9/4 193、9/11 185、9/18 205、9/25 212（+1）；季至 9/27，6/19、6/26 先到先得。本轮无新评价；TheDyrt 91。 2026-12-14 复查：总数 7/3 150、7/10 191（−1）、7/17 193（−1）、7/24 178（−1）、7/31 190（−1）、8/7 200（−1）、8/14 180（−2）、8/21 204（−3）、8/28 202（−2）、9/4 190（−3）、9/11 181（−4）、9/18 202（−3）、9/25 208（−4）；季至 9/27，6/19、6/26 先到先得。本轮无新评价；TheDyrt 91。 2026-12-15 复查：13 周六全部逐位直数补核：7/3 149、7/10 190、7/17 194、7/24 177、7/31 191、8/7 201、8/14 181、8/21 207、8/28 202、9/4 193、9/11 185、9/18 205、9/25 212（初报 7/31 197、8/7 203 系 Reserved 漏数已更正）；季至 9/27，6/19、6/26 先到先得。本轮无新评价；TheDyrt 91。 2026-12-16 复查：13 周六总数：7/3 146（分环补核定版，初报 145/147 作废）、7/10 190、7/17 194、7/24 177、7/31 190、8/7 200、8/14 181、8/21 207、8/28 202、9/4 193、9/11 185、9/18 205、9/25 212；季至 9/27，6/19、6/26 先到先得。本轮无新评价；TheDyrt 91。 2026-12-17 复查：13 周六总数：7/3 143、7/10 187、7/17 194、7/24 177、7/31 190、8/7 200、8/14 181、8/21 207、8/28 202、9/4 193、9/11 184、9/18 205、9/25 212（变化格分环对平）；季至 9/27，6/19、6/26 先到先得。本轮无新评价；TheDyrt 91。 2026-12-18 复查：13 周六总数：7/3 143、7/10 186、7/17 193、7/24 176、7/31 189、8/7 198、8/14 180、8/21 206、8/28 201、9/4 192、9/11 182、9/18 204、9/25 211（分环本轮未取到）；季至 9/27。本轮无新评价；TheDyrt 91。 2026-12-19 复查：13 周六总数全不变（7/3 143 至 9/25 211）。本轮无新评价；TheDyrt 91。 2026-12-20 复查：总可订数更新：7/3 142（−1）、7/10 186 不变、7/17 193、7/24 176、7/31 189（无条目）、8/7 199（+1）、8/14 180、8/21 207（+1）、8/28 203（+2），条目 more 已改；9/4 193（+1）、9/11 183（+1）、9/18 205（+1）、9/25 212（+1）无条目、只记本句；RV 位数本轮未查、条目 RV 数不改。本轮无新评价；TheDyrt 91。 2026-12-21 复查：总可订数：7/3 142、7/10 183（−3）、7/17 193、7/24 176、7/31 190（+1）、8/7 200（+1）、8/14 180、8/21 208（+1）、8/28 204（+1），条目 more 已改；9/4 194、9/11 184、9/18 206、9/25 213（各 +1）无条目、只记本句；RV 位数本轮未查。本轮无新评价。 2026-12-22 复查：总可订数：7/3 139、7/10 181、7/17 192、7/24 175、7/31 189、8/7 198、8/14 179、8/21 207、8/28 203，条目 more 已改；9/4 193、9/11 183、9/18 205、9/25 212 无条目、只记本句；RV 位数本轮未查。本轮无新评价。 2026-12-23 复查：总可订数：7/3 137、7/10 181、7/17 190、7/24 175、7/31 188、8/7 198、8/14 180、8/21 207、8/28 203，条目 more 已改；9/4 193、9/11 179、9/18 205、9/25 212 无条目、只记本句。本轮无新评价。 2026-12-24 复查：总可订数：7/3 137、7/10 181、7/17 190、7/24 175、7/31 189、8/7 199、8/14 180、8/21 208、8/28 204，条目 more 已改；9/4 194、9/11 180、9/18 206、9/25 213 无条目、只记本句。本轮无新评价。 2026-12-25 复查：总可订数：7/3 136、7/10 180、7/17 188、7/24 174、7/31 188、8/7 198、8/14 179、8/21 207、8/28 203，条目 more 已改；9/4 192、9/11 178、9/18 205、9/25 212 无条目、只记本句（初报子集口径作废，列表分页法复核）。本轮无新评价。 2026-12-26 复查：总可订数：7/3 136、7/10 179、7/17 188、7/24 174、7/31 188、8/7 197、8/14 178、8/21 205、8/28 201，条目 more 已改；9/4 192、9/11 178、9/18 205、9/25 212 只记本句。本轮无新评价。 2026-12-27 复查：总可订数 7/3 135、7/10 175、7/17 186、7/24 174、7/31 187、8/7 197、8/14 179、8/21 205、8/28 201，条目 more 已改；9/4 192、9/11 178、9/18 205、9/25 211 只记本句。本轮无新评价。 2026-12-28 复查：总可订数不变 7/3 135、7/10 175、7/17 186、7/24 174、7/31 187、8/7 197、8/14 179、8/21 205、8/28 201、9/4 192、9/11 178、9/18 205、9/25 211；小数字搜索索引子集作废。本轮无新评价。 2026-12-29 复查：总可订数 7/3 131、7/10 171、7/17 185、7/24 172、7/31 187、8/7 197、8/14 177、8/21 205、8/28 201、9/4 192、9/11 176、9/18 203、9/25 211。本轮无新评价。 2026-12-30 复查：总可订数 7/3 129、7/10 170、7/17 185、7/24 172、7/31 187、8/7 197、8/14 177、8/21 205、8/28 200、9/4 192、9/11 176、9/18 203、9/25 211；RV 子集 45,66,76,70,74,80,62,86,84,80,65,86,90。本轮无新评价。 2026-12-31 复查：总可订数 7/3 128、7/10 165、7/17 185、7/24 171、7/31 186、8/7 197、8/14 177、8/21 205、8/28 198、9/4 192、9/11 176、9/18 202、9/25 211；RV 子集 44,65,74,69,74,80,62,86,84,80,65,85,90。本轮无新评价。 2027-01-01 复查：总可订数 7/3 126、7/10 162、7/17 185、7/24 171、7/31 185、8/7 197、8/14 176、8/21 205、8/28 197、9/4 192、9/11 176、9/18 202、9/25 211；RV 子集 43,64,74,69,74,80,62,86,83,80,65,85,90。本轮无新评价。 2027-01-02 复查：总可订数 7/3 119、7/10 161、7/17 185、7/24 170、7/31 185、8/7 197、8/14 176、8/21 205、8/28 197、9/4 191、9/11 174、9/18 202、9/25 211；RV 子集 40,64,74,69,74,80,62,86,83,79,65,85,90。本轮无新评价。",
  },
  {
    campId: 37,
    reason: "Recreation.gov 6 个月窗口未开",
    checkNote: "6 个月滚动（自然月到日，非 180 天）：6 月档期 2026-12-19 起、7 月 2027-01-03 起、8 月 2027-02-07 起、9 月 2027-03-04 起滚动开放，每天太平洋时间早 7 点放票；2026-11-30 复查：仍未开窗，12/24 再查（届时放至 2027-06-24）；季 2027-03-26–10-30；Standard Nonelectric $40、RV Electric $65、Group $50; 2026-12-03 复查：仍未开窗；活页确认 Check back on December 24, 2026（fed03 #43 关闭，此前仅搜索快照见过、四次直接抓取未复现）；季 2027-03-26–10-30; 2026-12-04 复查：仍未放；活页确认 Check back on December 24, 2026 (12/24 23:00 GMT+8 放至 6/24)；季 3/26-10/30；#43 关闭再确认; 2026-12-05 复查：仍未放，活页确认 Check back on December 24, 2026 (12/24 23:00 GMT+8 放至 6/24)；季 3/26-10/30 2026-12-06 复查：仍未放（Check back on December 24, 2026）；季 3/26–10/30。 2026-12-07 复查：仍未放（Check back on December 24, 2026）；12-24 23:00 GMT+8 放至 2027-06-24；季 3/26–10/30。 2026-12-08 复查：仍未放（Check back on December 24, 2026）；12-24 23:00 GMT+8 放至 2027-06-24；季 3/26–10/30。 2026-12-09 复查：仍未放（Check back on December 24, 2026）；12-24 23:00 GMT+8 放至 2027-06-24；季 3/26–10/30。 2026-12-10 复查：仍未放（Check back on December 24, 2026）；季 3/26–10/30。 2026-12-11 复查：仍未放（Check back on December 24, 2026）；季 3/26–10/30。 2026-12-12 复查：仍未放（提示 2026-12-24 再查）。网页/官方路本轮无新评价；TheDyrt 74（+1 仍未定位）。 2026-12-13 复查：仍未放（提示 2026-12-24 再查）。本轮无新评价；TheDyrt 74（+1 仍未定位）。 2026-12-14 复查：仍未放（提示 2026-12-24 再查，放至 2027-06-24；季 3/26–10/30）。本轮无新评价；TheDyrt 74（+1 仍未定位）。 2026-12-15 复查：仍未放（提示 2026-12-24 再查，放至 2027-06-24；季 3/26–10/30）。本轮无新评价；TheDyrt 74（+1 仍未定位）。 2026-12-16 复查：仍未放（提示 2026-12-24 再查，放至 2027-06-24；季 3/26–10/30）。本轮无新评价；TheDyrt 74（+1 仍未定位）。 2026-12-17 复查：仍未放（提示 2026-12-24 再查，放至 2027-06-24；季 3/26–10/30）。本轮无新评价；TheDyrt 74（+1 仍未定位）。 2026-12-18 复查：仍未放（提示 2026-12-24 再查）。本轮无新评价；TheDyrt 74（+1 仍未定位）。 2026-12-19 复查：仍未放（提示 2026-12-24 再查）。本轮无新评价；TheDyrt 74。 2026-12-20 复查：仍未放（提示 2026-12-24 再查）。本轮无新评价；TheDyrt 74。 2026-12-21 复查：仍未放（提示 2026-12-24 再查）。本轮无新评价。 2026-12-22 复查：仍未放（提示 2026-12-24 再查）。本轮无新评价。 2026-12-23 复查：仍未放（提示 2026-12-24 明日再查）。本轮无新评价。 2026-12-24 复查：仍未放（提示 2026-12-24，太平洋 12/24 07:00＝北京时间 12/24 23:00 放至 2027-06-24，今晨未到时刻）。本轮无新评价。 2026-12-25 复查：窗口已开（太平洋 12/24 07:00 放至 2027-06-24），首查 6/19 现 77；6/20 现 83；6/21 现 80；6/22 现 80；6/23 现 81；6/24 现 75；放号提示已不在页面；小红书严格新 1 条为温泉清单文（非营地评价，入站待裁）。本轮无新评价。 2026-12-26 复查：6/19 现 78；6/20 现 84；6/21 现 80；6/22 现 82；6/23 现 82；6/24 现 74；6/25 首查 76。本轮无新评价。 2026-12-27 复查：6/19 现 78；6/20 现 83；6/21 现 80；6/22 现 81；6/23 现 80；6/24 现 72；6/25 现 72；6/26 首查 73。本轮无新评价。 2026-12-28 复查：6/19 76、6/20 80、6/21 77、6/22 75、6/23 79、6/24 70、6/25 68、6/26 69。本轮无新评价。 2026-12-29 复查：6/19 73、6/20 79、6/21 76、6/22 73、6/23 78、6/24 69、6/25 65、6/26 66、6/27 75（首查/新放）。本轮无新评价。 2026-12-30 复查：6/19 72、6/20 78、6/21 76、6/22 72、6/23 77、6/24 68、6/25 64、6/26 64、6/27 75、6/28 78（首查/新放）。本轮无新评价。 2026-12-31 复查：6/19 71、6/20 78、6/21 76、6/22 70、6/23 77、6/24 69、6/25 65、6/26 64、6/27 75、6/28 77、6/29 73（首查/新放）。本轮无新评价。 2027-01-01 复查：6/19 71、6/20 78、6/21 75、6/22 67、6/23 74、6/24 67、6/25 63、6/26 61、6/27 72、6/28 74、6/29 72、6/30 57（正式入表）。本轮无新评价。 2027-01-02 复查：6/19 66、6/20 76、6/21 73、6/22 65、6/23 73、6/24 66、6/25 63、6/26 60、6/27 69、6/28 73、6/29 69、6/30 50、7/1 52（今晨放号首查入表）。本轮无新评价。",
  },
  {
    campId: 39,
    reason: "Recreation.gov 6 个月窗口未开",
    checkNote: "分批放票：#64–95 与 #116–164 提前 6 个月、#96–113 只提前 7 天（自然月到日）；6 月档期 2026-12-19 起滚动开放，每天太平洋时间早 7 点放票；旺季 5 月底–9 月初，9/18、9/25 很可能已闭园；2026-11-30 复查：季开 2027-05-17、关 2027-09-05 已确认，旺季 $24；6 个月位仅放至 2027-05-29（5/30 于 2026-11-30 23:00 北京时间放）；#96–#113 提前 7 天；夏季周六未开窗; 2026-12-03 复查：仍未开窗；南北两园分批结构已确认——南园 #64–#95 与 #116–#164 走 6 个月（2027-05-17–26 已可订）、#96–#113 走 7 天（NR），118–141 号 5/17–26 显示关闭；北园 #1–#35 走 6 个月（2027-05-17–26 已可订，01–06 号 X）、#36–#43 走 7 天（NR）；6/19 的 6 个月列 12-19 开; 2026-12-04 复查：仍未放；两档已确认 (#64-95、#116-164 6 个月，#96-113 7 天)；已放至 2027-06-03；季 5/17-9/5 (9/6 起闭园); 2026-12-05 复查：6/4 周五已放出，28 可订、30 已订、084 不可订；#96-113 仍 NR，#118-141 关闭；6/5 周六未放、今晚 23:00 北京时间放；季 5/17-9/5 2026-12-06 复查：6/5 周六首查 26 位（#64–95 档 13、#116–164 档 13；#96–113 7 天档仍 NR）；季 5/17–9/5；下一放出 6/6。 2026-12-07 复查：6/5 周六 26–23 位；6/6 42 位；季 5/17–9/5。 2026-12-08 复查：6/5 周六 23–21 位；6/6 42 位；季 5/17–9/5。 2026-12-09 复查：6/5 周六 18 位（基线 21，−3）；6/6 42 位；季 5/17–9/5。 2026-12-10 复查：6/5 周六 16 位（基线 18，−2）；6/6 41 位；6/7 47 位；季 5/17–9/5。 2026-12-11 复查：6/5 周六 15 位（−1）；6/6 41 位（不变）；6/7 47 位（不变）；118–141 号 17 位 6/5–14 Campsite Closed；096–113 号 7 天档尚未放出；084 Not Available；6 个月窗口放至 6/10；开园 2027-05-17。 2026-12-12 复查：6/5 13（−2）、6/6 41、6/7 47、6/8 51；6 个月窗口已进至 6/11（新放 46 位）；118–141 号 Campsite Closed、096–113 号 7 天档未放、084 Not Available；开园 2027-05-17。网页/官方路本轮无新评价；TheDyrt South 45、North 15（North 计数 215 旁证、评分未再现）。 2026-12-13 复查：6/5 13、6/6 41、6/7 47、6/8 51、6/9 55、6/10 52、6/11 45、6/12 新放 32；096–113 号 7 天档未放；开园 2027-05-17。本轮无新评价；TheDyrt South 45、North 15（North 计数 215 本轮未再旁证）。 2026-12-14 复查：6/5 12、6/6 41、6/7 47、6/8 50、6/9 51、6/10 47、6/11 41、6/12 22、6/13 新放 38；096–113 号 7 天档未放；开园 2027-05-17。本轮无新评价；TheDyrt South 45、North 15（North 计数 215 部分复核）。 2026-12-15 复查：6/5 12、6/6 41、6/7 44、6/8 47、6/9 47、6/10 45、6/11 40、6/12 21、6/13 38、6/14 新放 42；096–113 号 7 天档未放；开园 2027-05-17。本轮无新评价；TheDyrt South 45、North 15（North 计数 215 部分复核）。 2026-12-16 复查：6/6 42、6/7 45、6/8 46、6/9 46、6/10 45、6/11 39、6/12 18、6/13 36、6/14 38、6/15 新放 40；096–113 号实际 14 位、7 天档未放；开园 2027-05-17。本轮无新评价；TheDyrt South 45、North 15（North 计数 215 部分复核）。 2026-12-17 复查：6/7 44、6/8 43、6/9 44、6/10 43、6/11 37、6/12 18、6/13 35、6/14 36、6/15 39、6/16 新放 37；096–113 号 7 天档未放；开园 2027-05-17。本轮无新评价；TheDyrt South 45、North 15。 2026-12-18 复查：6/7 44、6/8 43、6/9 44、6/10 43、6/11 37、6/12 17、6/13 35、6/14 36、6/15 39、6/16 35、6/17 新放 12；7 天档未放。本轮无新评价；TheDyrt South 45、North 15。 2026-12-19 复查：6/8–6/17 多日减少（6/17 现 6），6/18 新放 2；6/19 未放。本轮无新评价；TheDyrt South 45、North 15。 2026-12-20 复查：6/19 首查 1 位（071 ADA）；6/7–6/18 逐日 43、41、42、42、35、15、33、35、38、34、6、2。本轮无新评价；TheDyrt South 45、North 15。 2026-12-21 复查：6/19 现 1（071 ADA，不变）；6/20 首查 31。本轮无新评价。 2026-12-22 复查：6/19 现 1（不变）；6/20 现 30（−1）；6/21 首查 30。本轮无新评价。 2026-12-23 复查：6/19 现 1；6/20 现 30；6/21 现 26；6/22 首查 28。本轮无新评价。 2026-12-24 复查：6/19 现 1；6/20 现 28；6/21 现 23；6/22 现 24；6/23 首查 24。本轮无新评价。 2026-12-25 复查：6/19 现 1；6/20 现 28；6/21 现 22；6/22 现 22；6/23 现 23；6/24 首查 22。本轮无新评价。 2026-12-26 复查：6/19 现 1；6/20 现 29；6/21 现 23；6/22 现 22；6/23 现 23；6/24 现 16；6/25 首查 8。本轮无新评价。 2026-12-27 复查：6/19 现 0；6/20 现 28；6/21 现 22；6/22 现 21；6/23 现 19；6/24 现 13；6/25 现 3；6/26 首查 6。本轮无新评价。 2026-12-28 复查：6/19 0、6/20 28、6/21 22、6/22 21、6/23 19、6/24 13、6/25 3、6/26 5。本轮无新评价。 6/26 拆分 #64–95:1、#116–164:4。 2026-12-29 复查：6/19 0、6/20 28、6/21 19、6/22 18、6/23 19、6/24 13、6/25 2、6/26 2、6/27 15（首查/新放）。本轮无新评价。 6/26 拆分 #64–95:1（071 ADA）、#116–164:1（116 ADA）；6/27 列表直数 14（搜索口径 15 差 1）。 2026-12-30 复查：6/19 0、6/20 28、6/21 19、6/22 18、6/23 18、6/24 12、6/25 2、6/26 2、6/27 14、6/28 10（首查/新放）。本轮无新评价。 6/27 拆分 #64–95:5（含 071 ADA）、#116–164:9（含 116 ADA），列表/搜索同为 14（昨日差 1 消失）；6/28 5/5 同为 10。 2026-12-31 复查：6/19 0、6/20 28、6/21 19、6/22 18、6/23 18、6/24 12、6/25 3、6/26 3、6/27 14、6/28 10、6/29 10（首查/新放）。本轮无新评价。 6/28 拆分 #64–95:5（含 071 ADA）、#116–164:5（含 116 ADA）列表 10；6/29 4（含 071 ADA）/6（无 ADA）列表 10；搜索口径本轮无法复核（搜索接口不按空位过滤），以 availability API 列表为准。6/25、6/26 各 +1（2→3）。 2027-01-01 复查：6/19 0、6/20 27、6/21 18、6/22 18、6/23 17、6/24 11、6/25 2、6/26 2、6/27 14、6/28 10、6/29 10、6/30 5（正式入表）。本轮无新评价。 6/28 拆分 #64–95:5（含 071 ADA）、#116–164:5（含 116 ADA）列表 10；6/29 4/6 列表 10；6/30 2/3 列表 5；以 availability API 列表为准。 2027-01-02 复查：6/19 0、6/20 26、6/21 18、6/22 18、6/23 16、6/24 11、6/25 1、6/26 2、6/27 14、6/28 10、6/29 10、6/30 3、7/1 1（今晨放号首查入表）。本轮无新评价。 6/28 拆分 #64–95:5（含 071 ADA）、#116–164:5（含 116 ADA）列表 10；6/29 4/6 列表 10；6/30 1/2 列表 3；7/1 仅 071 ADA 1 位；以 availability API 列表为准。",
  },
  {
    campId: 7,
    reason: "Recreation.gov 6 个月窗口未开",
    checkNote: "分批放票：6 个月/2 周/4 天三档；2027 年环对应关系待官方公布，首次现查以 Seasons and Fees 页为准；6 月档期 2026-12-19 起滚动开放；2026-11-30 复查（浏览器活页）：仍未开窗，已放至 2027-05-29；季 2027-05-18–09-30，$24；6/19 的 6 个月列 2026-12-19 开; 2026-12-03 复查：仍未开窗；分批放票三列均分已确认（6 个月/2 周/4 天），B/C 环 2027-05-18–27 已可订（6 个月列）、A 环 NR（后两列）；6/19 的 6 个月列 12-19 开；季 2027-05-18–09-29; 2026-12-04 复查：仍未放；三列分批已确认；已放至 2027-06-03；季 5/18-9/30; 2026-12-05 复查：6/4 周五已放出，18 可订 (B 环 36、37、41、43、44；C 环 55、58、60-63、65、67、68、70-73)，9 已订 (54、56、57、59、66、69、88、89、90)；A 环与其余仍 NR；6/5 周六未放、今晚 23:00 北京时间放；季 5/18-9/30 2026-12-06 复查：6/5 周六首查 17 位（B 环 36、37、44 号；C 环 56、58–63、65、68、70–73、89 号；A 环与其余仍 NR；分批按位块不按整环）；季 5/18–9/30/2027（NPS Conditions 页 2026-12-06 首次改为 2027 年版，季末 9/29→9/30）；下一放出 6/6。 2026-12-07 复查：6/5 周六 17–13 位（B/C 环共 27 位可订池）；6/6 18 位；季 5/18–9/30/2027。 2026-12-08 复查：6/5 周六 13–12 位（B/C 环共 27 位可订池）；6/6 18 位；季 5/18–9/29/2027。 2026-12-09 复查：6/5 周六 12 位（基线 13，−1）；6/6 16 位；季 5/18–9/29/2027。 2026-12-10 复查：6/5 周六 12 位（不变）；6/6 16 位；6/7 16 位；季 5/18–9/29/2027。 2026-12-11 复查：6/5 周六 10 位（−2）；6/6 15 位（−1）；6/7 16 位（不变）；6/5–7 仅 27/90 位已放；季 5/18–9/29/2027。 2026-12-12 复查：6/5 10→4（两次核实）、6/6 15、6/7 16、6/8 13；6/5–7 仍仅 27/90 位已放；季 5/18–9/29。网页/官方路本轮无新评价；TheDyrt 55。 2026-12-13 复查：6/5 4、6/6 14、6/7 15、6/8 14、6/9 11、6/10 11、6/11 12、6/12 16；季 5/18–9/29。本轮无新评价；TheDyrt 55。 2026-12-14 复查：6/5 2、6/6 14、6/7 15、6/8 13、6/9 11、6/10 11、6/11 11、6/12 16、6/13 新放 18；季 5/18–9/29。本轮无新评价；TheDyrt 55。 2026-12-15 复查：6/5 3、6/6 14、6/7 15、6/8 14、6/9 11、6/10 9、6/11 11、6/12 16、6/13 17、6/14 新放 16；季 5/18–9/29。本轮无新评价；TheDyrt 55。 2026-12-16 复查：6/6 13、6/7 15、6/8 14、6/9 12、6/10 8、6/11 6、6/12 11、6/13 15、6/14 13、6/15 新放 11；季 5/18–9/29。本轮无新评价；TheDyrt 55。 2026-12-17 复查：6/7 16、6/8 14、6/9 12、6/10 7、6/11 5、6/12 10、6/13 15、6/14 13、6/15 11、6/16 新放 7；季 5/18–9/29。本轮无新评价；TheDyrt 55。 2026-12-18 复查：6/7 16、6/8 14、6/9 13、6/10 7、6/11 5、6/12 10、6/13 15、6/14 13、6/15 12、6/16 7、6/17 新放 2；季 5/18–9/29。本轮无新评价；TheDyrt 55。 2026-12-19 复查：6/7–6/17 多日各 −1/−2，6/18 新放 0 位（27 Reserved）；6/19 未放。本轮无新评价；TheDyrt 55。 2026-12-20 复查：6/19 首查 2 位（44、59，多为 NYR），续查时仅剩 1 位（又订走 1）；6/7–6/18 逐日 15、13、12、5、2、7、14、11、10、5、1、0。本轮无新评价；TheDyrt 55。 2026-12-21 复查：6/19 现 1（不变）；6/20 首查 15。本轮无新评价。 2026-12-22 复查：6/19 现 1（不变）；6/20 现 12（−3）；6/21 首查 10。本轮无新评价。 2026-12-23 复查：6/19 现 0、订满；6/20 现 12；6/21 现 9；6/22 首查 2。本轮无新评价。 2026-12-24 复查：6/19 现 1（回补、已移出 soldOutWeekends）；6/20 现 11；6/21 现 8；6/22 现 1；6/23 首查 1。本轮无新评价。 2026-12-25 复查：6/19 现 1；6/20 现 10；6/21 现 7；6/22 现 1；6/23 现 2；6/24 首查 4。本轮无新评价。 2026-12-26 复查：6/19 现 1；6/20 现 10；6/21 现 7；6/22 现 1；6/23 现 2；6/24 现 3；6/25 首查 1。本轮无新评价。 2026-12-27 复查：6/19 现 1；6/20 现 11；6/21 现 8；6/22 现 2；6/23 现 2；6/24 现 3；6/25 现 0；6/26 首查 0。本轮无新评价。 2026-12-28 复查：6/19 0、6/20 11、6/21 8、6/22 1、6/23 1、6/24 2、6/25 0、6/26 0。本轮无新评价。 2026-12-29 复查：6/19 0、6/20 11、6/21 8、6/22 0、6/23 0、6/24 2、6/25 0、6/26 0、6/27 0（首查/新放）。本轮无新评价。 A/B/C 环 6/26、6/27 全 0。 2026-12-30 复查：6/19 0、6/20 7、6/21 4、6/22 0、6/23 1、6/24 2、6/25 0、6/26 0、6/27 0、6/28 0（首查/新放）。本轮无新评价。 A/B/C 环 6/27、6/28 全 0。 2026-12-31 复查：6/19 0、6/20 7、6/21 4、6/22 0、6/23 1、6/24 2、6/25 0、6/26 0、6/27 0、6/28 0、6/29 0（首查/新放）。本轮无新评价。 A/B/C 环 6/28、6/29 全 0。 2027-01-01 复查：6/19 0、6/20 7、6/21 4、6/22 0、6/23 1、6/24 2、6/25 0、6/26 0、6/27 0、6/28 0、6/29 0、6/30 0（正式入表）。本轮无新评价。 A/B/C 环 6/28–6/30 全 0。 2027-01-02 复查：6/19 0、6/20 7、6/21 5、6/22 0、6/23 1、6/24 2、6/25 0、6/26 0、6/27 0、6/28 0、6/29 0、6/30 0、7/1 0（今晨放号首查入表）。本轮无新评价。 A/B/C 环及 walk-to 位 6/28–7/1 全 0；7/1 的 5 位全被订。",
  },
  {
    campId: 6,
    reason: "Recreation.gov 6 个月窗口未开",
    checkNote: "6 个月滚动（自然月到日，非 180 天）：6 月档期 2026-12-19 起、7 月 2027-01-03 起、8 月 2027-02-07 起、9 月 2027-03-04 起滚动开放，每天太平洋时间早 7 点放票；2026 年受限、据地方指南关闭至 2027 年 2 月，首次现查在 Recreation.gov 页面核对 2027 夏季是否正常放号；2026-11-30 复查（浏览器活页）：仍未开窗，Seasons & Fees 页无窗口、无费率（“No Rates Available”）；预计 2027 年夏季重开、预订 2027 年春末/初夏上线; 2026-12-03 复查：仍未开窗；设施警示确认预计 2027 年夏季重开、预订仅于 2027 年春末/夏初上线，不走标准 12-19 窗口；季日期仍未定; 2026-12-04 复查：仍未放；设施警示确认预计 2027 年夏季重开、预订仅于 2027 年春末/夏初上线，不走标准 12-19 窗口；季日期仍未定; 2026-12-05 复查：仍未放；设施警示确认预计 2027 年夏季重开、预订仅于 2027 年春末/夏初上线，不走标准 12-19 窗口 2026-12-06 复查：仍未放；设施警示确认 2027 年夏季重开、预订春末/夏初上线。 2026-12-07 复查：仍未放；警示确认 2027 年夏季重开、预订春末/夏初上线。 2026-12-08 复查：仍未放；无新的官方日期公告。 2026-12-09 复查：仍未放；无新的官方日期公告。 2026-12-10 复查：仍未放；无新的官方日期公告。 2026-12-11 复查：仍未放；无新的官方日期公告。 2026-12-12 复查：无新公告（仍 2026-11-09 更新：2027 年夏季重开、预订晚春/初夏上线）。网页/官方路本轮无新评价；TheDyrt 42。 2026-12-13 复查：无新公告（仍预计 2027 年夏季重开、预订晚春/初夏上线）。本轮无新评价；TheDyrt 42。 2026-12-14 复查：无新公告（仍预计 2027 年夏季重开、预订晚春/初夏上线）。本轮无新评价；TheDyrt 42。 2026-12-15 复查：无新公告（仍预计 2027 年夏季重开、预订晚春/初夏上线）。本轮无新评价；TheDyrt 42。 2026-12-16 复查：无新公告（仍预计 2027 年夏季重开、预订晚春/初夏上线）。本轮无新评价；TheDyrt 42。 2026-12-17 复查：无新公告（仍预计 2027 年夏季重开、预订晚春/初夏上线）。本轮无新评价；TheDyrt 42。 2026-12-18 复查：无新公告（仍预计 2027 夏重开、预订晚春/初夏上线）。本轮无新评价；TheDyrt 42。 2026-12-19 复查：无新公告（仍预计 2027 夏重开、预订晚春/初夏上线）。本轮无新评价；TheDyrt 42。 2026-12-20 复查：无新公告（仍预计 2027 夏重开、预订晚春/初夏上线）。本轮无新评价；TheDyrt 42。 2026-12-21 复查：无新公告（仍预计 2027 夏重开、预订晚春/初夏上线）。本轮无新评价。 2026-12-22 复查：无新公告（仍预计 2027 夏重开、预订晚春/初夏上线）。本轮无新评价。 2026-12-23 复查：无新公告。本轮无新评价。 2026-12-24 复查：仍 check back soon、6/19–6/28 Not Available，无新日期。本轮无新评价。 2026-12-25 复查：仍 check back soon，无新日期（预计 2027 年 5 月下旬重开）。本轮无新评价。 2026-12-26 复查：仍 check back soon，无新日期。本轮无新评价。 2026-12-27 复查：仍 check back soon，2027 夏重开、晚春/夏初订位不变。本轮无新评价。 2026-12-28 复查：仍 check back soon，2027 夏重开、晚春/夏初订位不变。本轮无新评价。 2026-12-29 复查：仍 check back soon，2027 夏重开、晚春/夏初订位不变。本轮无新评价。 2026-12-30 复查：仍 check back soon，2027 夏重开、晚春/夏初订位不变。本轮无新评价。 2026-12-31 复查：仍 check back soon，2027 夏重开、晚春/夏初订位不变。本轮无新评价。 2027-01-01 复查：仍 check back soon，2027 夏重开、晚春/夏初订位不变。本轮无新评价。 2027-01-02 复查：仍未开放（API 6/7/8/9 月 143 位 availabilities 全空），2027 夏重开、晚春/夏初订位不变。本轮无新评价。",
  },
  {
    campId: 54,
    reason: "Recreation.gov 6 个月滚动放票中，5 月档期已开",
    checkNote: "季 2027-05-21–09-18；2026-11-26 复查：5/26 今晨 07:00 放出、109 个可订（126、169、176 号已订；111、112 号不可订）；5/25 109 个（昨 110，123 号 Thetis Creek 新被订）；5/21 94 个、5/22 94 个、5/23 100 个、5/24 110 个可订（2026-11-24 计数，不变）；5/27 将于 2026-11-27 07:00 放出；6 月档期仍 2026-12-19 起滚动；9/25 季外；2026-11-30 复查：5/27、5/28、5/29 均已放出；5/29 周六 92 位可订（90 非 ADA；21 位已订含 Group Site A；28 位先到先得；111、112 号不可订）；系统实际 142 个单人位 + Group Site A，其中可订 112 个（此前“约 106 个单人位”有误）；费率 Standard $27/$54、Group $158；5/30 于 2026-11-30 23:00 北京时间放出; 2026-12-02 复查：5/31、6/1 均已放出（最新可订 6/1，111/113 位；6/2 未放）；5/31 109/113 位（001、128、Group Site A、169 已订）；5/29 周六 83/113 不变；下一放出 6/2; 2026-12-03 复查：6/2 已放出（111/113 位，最新可订 6/2；6/3、6/4 全部 NR）；5/29 周六 83/113、5/31 109/113、6/1 111/113 均不变；6/1、6/2 已订仅 167、169 号与 Group Site A，001、128 号自 6/1 起可订；下一放出 6/3; 2026-12-04 复查：6/3 已放出 (108/113 位；172、001、167、GROUP SITE A、169 已订)；5/29 83->82、6/1 111->110、6/2 111->110、5/31 109 不变；6/4 未放、今晚 23:00 北京时间放 (下轮查)；下一放出 6/4; 2026-12-05 复查：6/4 周五已放出 (107/113 位；001、020、172、167、169 已订)；5/29 82->81、6/3 108 不变；6/5 周六未放、今晚 23:00 北京时间放 (下轮查)；下一放出 6/5 2026-12-06 复查：6/5 周六首查 104/113 位（Group Site A、001、020、126、135、136、167、169、172 已订；新增已订 126、135、136）；下一放出 6/6；季 5/21–9/18；9/25 季外。 2026-12-07 复查：6/5 周六 104–101 位（新增已订 137 号；Group Site A 已订；先到先得 28 位；111、112 号 N/A）；6/6 新放出 104 位；季 5/21–9/18；9/25 季外；今晚 23:00 GMT+8 放 6/7。 2026-12-08 复查：6/5 周六 101–97 位（新增已订 101、102、123、130 号；Group Site A 已订；先到先得 28 位；111、112 号 N/A）；6/6 新放出 104 位；6/7 首查 106 位；季 5/21–9/18；9/25 季外；6/8 今晚 23:00 GMT+8 放。 2026-12-09 复查：6/5 周六 96 位（基线 97，−1）；6/6 104 位；6/7 106 位；6/8（周二到达）已放出、103 位可订；6/9 仍未放；季 5/21–9/18；9/25 季外。 2026-12-10 复查：6/5 周六 95 位（基线 96，−1）；6/6 103 位；6/7 105 位；6/8 99 位（昨 103）；6/9 已新放出、97 位可订；季 5/21–9/18；9/25 季外。 2026-12-11 复查：6/5 周六 94 位（−1）；6/6 103 位（不变）；6/7 105 位（不变）；6/8 99 位；6/9 96 位（−1）；6/10 96 位新放出；6/11 起多数位仍 Not Yet Released；季 5/21–9/18；9/25 季外。 2026-12-12 复查：6/5 94、6/6 102（−1）、6/7 104（−1）、6/8 98（−1）、6/9 95（−1）、6/10 95（−1）、6/11 新放出 65 位；6/12–14 未放；季 5/21–9/18。网页/官方路本轮无新评价；TheDyrt 34。 2026-12-13 复查：6/5 93、6/6 101、6/7 104、6/8 97、6/9 95、6/10 95、6/11 61、6/12 新放 61；季 5/21–9/18。本轮无新评价；TheDyrt 34。 2026-12-14 复查：6/5 93、6/6 101、6/7 104、6/8 97、6/9 95、6/10 95、6/11 61、6/12 61、6/13 新放 98；季 5/21–9/18。本轮无新评价；TheDyrt 34。 2026-12-15 复查：6/5 93、6/6 102、6/7 104、6/8 98、6/9 95、6/10 95、6/11 58、6/12 58、6/13 99、6/14 新放 96；季 5/21–9/18。本轮无新评价；TheDyrt 34。 2026-12-16 复查：6/6 102、6/7 104、6/8 98、6/9 95、6/10 95、6/11 58、6/12 58、6/13 98、6/14 93、6/15 新放 94；季 5/21–9/18。本轮无新评价；TheDyrt 34。 2026-12-17 复查：6/7 104、6/8 98、6/9 95、6/10 95、6/11 58、6/12 58、6/13 98、6/14 93、6/15 94、6/16 新放 92；季 5/21–9/18。本轮无新评价；TheDyrt 34。 2026-12-18 复查：6/7 104、6/8 98、6/9 95、6/10 92、6/11 55、6/12 55、6/13 98、6/14 93、6/15 94、6/16 92、6/17 新放 71；季 5/21–9/18。本轮无新评价；TheDyrt 34。 2026-12-19 复查：6/7–6/17 不变，6/18 新放 64；6/19 未放。本轮无新评价；TheDyrt 34。 2026-12-20 复查：6/19 首查 61 位；6/7–6/18 逐日 103、97、94、89、54、54、95、93、93、91、61、61（多格 −1 至 −3，6/17 71→61）。本轮无新评价；TheDyrt 34。 2026-12-21 复查：6/19 现 57（−4）；6/20 首查 84。本轮无新评价。 2026-12-22 复查：6/19 现 54（−3）；6/20 现 77（−7）；6/21 首查 85。本轮无新评价。 2026-12-23 复查：6/19 现 54；6/20 现 77；6/21 现 85；6/22 首查 85。本轮无新评价。 2026-12-24 复查：6/19 现 54；6/20 现 77；6/21 现 85；6/22 现 83；6/23 首查 76。本轮无新评价。 2026-12-25 复查：6/19 现 54；6/20 现 77；6/21 现 85；6/22 现 83；6/23 现 77；6/24 首查 73。本轮无新评价。 2026-12-26 复查：6/19 现 54；6/20 现 77；6/21 现 85；6/22 现 83；6/23 现 77；6/24 现 73；6/25 首查 71。本轮无新评价。 2026-12-27 复查：6/19 现 53；6/20 现 77；6/21 现 83；6/22 现 81；6/23 现 75；6/24 现 70；6/25 现 64；6/26 首查 64。本轮无新评价。 2026-12-28 复查：6/19 48、6/20 77、6/21 83、6/22 81、6/23 75、6/24 70、6/25 63、6/26 63。本轮无新评价。 2026-12-29 复查：6/19 48、6/20 77、6/21 83、6/22 81、6/23 75、6/24 70、6/25 63、6/26 63、6/27 88（首查/新放）。本轮无新评价。 2026-12-30 复查：6/19 46、6/20 77、6/21 83、6/22 81、6/23 75、6/24 70、6/25 62、6/26 62、6/27 88、6/28 90（首查/新放）。本轮无新评价。 2026-12-31 复查：6/19 43、6/20 77、6/21 83、6/22 81、6/23 75、6/24 68、6/25 59、6/26 59、6/27 86、6/28 89、6/29 91（首查/新放）。本轮无新评价。 2027-01-01 复查：6/19 43、6/20 77、6/21 81、6/22 79、6/23 73、6/24 66、6/25 59、6/26 59、6/27 86、6/28 89、6/29 91、6/30 82（正式入表）。本轮无新评价。 2027-01-02 复查：6/19 38、6/20 77、6/21 81、6/22 81、6/23 75、6/24 67、6/25 55、6/26 55、6/27 83、6/28 87、6/29 90、6/30 75、7/1 55（今晨放号首查入表）。6/30 与 7/1 二次复查实时被订（76→75、56→55）、三查稳定后入表。本轮无新评价。",
  },
  {
    campId: 55,
    reason: "Recreation.gov 6 个月窗口未开",
    checkNote: "6 个月滚动（自然月到日，非 180 天）：6 月档期 2026-12-19 起、7 月 2027-01-03 起、8 月 2027-02-07 起、9 月 2027-03-04 起滚动开放，每天太平洋时间早 7 点放票；2026-11-30 复查：仍未开窗，已放 2027-05-21–05-29；季 2027-05-21–09-11；Standard $36/$72、Group $100; 2026-12-04 复查：已用正确园 234501 (Snoqualmie River) 复核：标准 6 个月滚动、6/19 于 12-19 开、仍未放；团体 03 号 9/6-9 可订；12-03 查错园 (Malheur 10372562) 已纠正；费率以本次活页为准：标准 $36、团体 $72; 2026-12-05 复查：6/4 周五已放出，34 可订、03 号已订；6/5 周六未放 (03 号多晚已订除外)、今晚 23:00 北京时间放；季 5/21-9/11；团体 03 号 9/6-9 可订 2026-12-06 复查：6/5 周六首查 34 位、03 号已订（园号 234501 已确认）；季 5/21–9/11；下一放出 6/6。 2026-12-07 复查：6/5 周六 34–33 位；6/6 35 位；003 号异常：6/7–10 显示 Available、6/11–12 Reserved，与其余位 6/7 起 Not Yet Released 不同、未当作 6/7 可订；季 5/21–9/11。 2026-12-08 复查：6/5 周六 33 位（与昨日一致）；6/6 35 位；003 号异常仍在：6/4–5 Reserved、6/6–10 Available、6/11–12 Reserved，未当作 6/7 放号。 2026-12-09 复查：6/5 周六 33 位（与昨日一致）；6/6 35 位；003 号异常仍在：6/4–5 Reserved、6/6–10 Available、6/11–12 Reserved，未当作 6/7 放号。 2026-12-10 复查：6/5 周六 33 位（不变）；6/6 35 位；6/7 35 位；003 号异常仍在：6/4–5 Reserved、6/6–10 Available、6/11–12 Reserved，未当作 6/7 放号。 2026-12-11 复查：6/5 周六 33 位（不变）；6/6 35 位；6/7 35 位；6/11–14 尚未放出。 2026-12-12 复查：6/5 33、6/6 35、6/7 35、6/8 34；6/11 已放出 33 位；6/12–14 未放。网页/官方路本轮无新评价；TheDyrt 23。 2026-12-13 复查：6/5 32、6/6 35、6/7 35、6/8 34、6/9 34、6/10 35、6/11 33、6/12 新放 33。本轮无新评价；TheDyrt 23。 2026-12-14 复查：6/5 32、6/6 35、6/7 35、6/8 34、6/9 34、6/10 35、6/11 33、6/12 33、6/13 新放 34。本轮无新评价；TheDyrt 23。 2026-12-15 复查：6/5 32、6/6 35、6/7 35、6/8 34、6/9 34、6/10 35、6/11 33、6/12 33、6/13 34、6/14 新放 35。本轮无新评价；TheDyrt 23。 2026-12-16 复查：6/6 35、6/7 35、6/8 34、6/9 34、6/10 35、6/11 33、6/12 33、6/13 34、6/14 35、6/15 新放 35。本轮无新评价；TheDyrt 23。 2026-12-17 复查：6/7 34、6/8 33、6/9 33、6/10 34、6/11 33、6/12 33、6/13 33、6/14 34、6/15 34、6/16 新放 33。本轮无新评价；TheDyrt 23。 2026-12-18 复查：6/7 34、6/8 33、6/9 33、6/10 34、6/11 32、6/12 32、6/13 33、6/14 34、6/15 34、6/16 32、6/17 新放 29。本轮无新评价（小红书严格新 1 条为西雅图活动帖、与本园无关）；TheDyrt 23。 2026-12-19 复查：6/17 现 22（−7），6/18 新放 22；6/19 未放。本轮无新评价；TheDyrt 23。 2026-12-20 复查：6/19 首查 23 位；6/7–6/18 逐日 35、34、34、35、32、32、34、35、35、33、23、23（均匀 +1 疑基线计数差）。本轮无新评价；TheDyrt 23。 2026-12-21 复查：6/19 现 16（−7，网格复核）；6/20 首查 33。本轮无新评价。 2026-12-22 复查：6/19 现 16（不变）；6/20 现 33（不变）；6/21 首查 35。本轮无新评价。 2026-12-23 复查：6/19 现 16；6/20 现 33；6/21 现 35；6/22 首查 35。本轮无新评价。 2026-12-24 复查：6/19 现 16；6/20 现 34；6/21 现 35；6/22 现 35；6/23 首查 35。本轮无新评价。 2026-12-25 复查：6/19 现 16；6/20 现 33；6/21 现 35；6/22 现 35；6/23 现 35；6/24 首查 34。本轮无新评价。 2026-12-26 复查：6/19 现 16；6/20 现 34；6/21 现 35；6/22 现 35；6/23 现 35；6/24 现 34；6/25 首查 31。本轮无新评价。 2026-12-27 复查：6/19 现 14；6/20 现 33；6/21 现 35；6/22 现 35；6/23 现 35；6/24 现 34；6/25 现 31；6/26 首查 31。本轮无新评价。 2026-12-28 复查：6/19 14、6/20 33、6/21 35、6/22 35、6/23 35、6/24 34、6/25 31、6/26 31。本轮无新评价。 2026-12-29 复查：6/19 14、6/20 33、6/21 35、6/22 35、6/23 35、6/24 33、6/25 28、6/26 28、6/27 33（首查/新放）。本轮无新评价。 2026-12-30 复查：6/19 13、6/20 34、6/21 35、6/22 35、6/23 35、6/24 33、6/25 28、6/26 28、6/27 34、6/28 34（首查/新放）。本轮无新评价。 2026-12-31 复查：6/19 11、6/20 34、6/21 35、6/22 35、6/23 35、6/24 33、6/25 28、6/26 28、6/27 34、6/28 34、6/29 34（首查/新放）。本轮无新评价。 2027-01-01 复查：6/19 10、6/20 34、6/21 35、6/22 35、6/23 35、6/24 33、6/25 27、6/26 27、6/27 34、6/28 34、6/29 34、6/30 34（正式入表）。本轮无新评价。 2027-01-02 复查：6/19 10、6/20 34、6/21 35、6/22 35、6/23 35、6/24 33、6/25 25、6/26 25、6/27 34、6/28 34、6/29 34、6/30 34、7/1 34（今晨放号首查入表）。本轮无新评价。",
  },
  {
    campId: 56,
    reason: "Recreation.gov 6 个月窗口未开",
    checkNote: "6 个月滚动（自然月到日，非 180 天）：6 月档期 2026-12-19 起、7 月 2027-01-03 起、8 月 2027-02-07 起、9 月 2027-03-04 起滚动开放，每天太平洋时间早 7 点放票；2026-11-30 复查：6 个月滚动已按 Seasons & Fees 页核实（非推断），已放 2027-05-18–05-29；季 2027-05-18–10-04；Standard $40、Walk To $35、Group $55/$50、Yurt $90；营位数三说并存（Recreation.gov 44 标准 + 9 walk-in + 3 yurt；TheDyrt 46 + 10 walk-in；FS 官网 46 + 8 walk-in），未裁定; 2026-12-03 复查：仍未开窗；标准 6 个月滚动、无特别公告；已开至至少 2027-05-27；A 环 001–023 多为先到先得，B 环、Hike-In、Yurt 可订；6/19 于 12-19 开; 2026-12-04 复查：个体位仍未放；已放至 2027-06-03；团体位 002/040/053 已可订 9 月 (更长窗口)；季 5/18-10/4；6/19 于 12-19 开; 2026-12-05 复查：6/4 周五已放出，40 可订、0 已订，18 先到先得 (006-023)；6/5 周六未放、今晚 23:00 北京时间放；团体位 002/040/053 已可订 9 月 2026-12-06 复查：6/5 40 位不变、0 已订，18 位先到先得（006–023）；季 5/18–10/4；团体位 002/040/053 已可订 9 月；下一放出 6/6。 2026-12-07 复查：6/5 周六 40–39 位（仅 031 号已订）；6/6 40 位；季 5/18–10/4。 2026-12-08 复查：6/5 周六 39 位（与昨日一致，仅 031 号已订）；6/6 40 位；季 5/18–10/4。置顶评价排序视图差异：TheDyrt 现置顶 Ryan M. Sep 30, 2026（计数仍 18）而非上轮记录的 Fraun P. 2026-09-19，未采为新，下轮看计数是否动到 19 再定。 2026-12-09 复查：6/5 周六 39 位（与昨日一致）；6/6 40 位；季 5/18–10/4。 2026-12-10 复查：6/5 周六 39 位（不变）；6/6 40 位；6/7 40 位；季 5/18–10/4。 2026-12-11 复查：6/5 周六 39 位（不变）；6/6 40 位；6/7 40 位；季 5/18–10/4。 2026-12-12 复查：6/5 39、6/6 40、6/7 40、6/8 40；Loop A 006–023 先到先得。网页/官方路本轮无新评价；TheDyrt 18；旺季 May 18–Oct 4, 2027 再确认。 2026-12-13 复查：6/5 38、6/6 40、6/7 40、6/8 40、6/9 40、6/10 39、6/11 38、6/12 37；旺季 May 18–Oct 4, 2027。本轮无新评价；TheDyrt 18。 2026-12-14 复查：6/5 37、6/6 39、6/7 40、6/8 40、6/9 40、6/10 39、6/11 38、6/12 36、6/13 新放 38；旺季 May 18–Oct 4, 2027。本轮无新评价；TheDyrt 18。 2026-12-15 复查：6/5 37、6/6 39、6/7 40、6/8 40、6/9 40、6/10 39、6/11 38、6/12 36、6/13 37、6/14 新放 38；旺季 May 18–Oct 4, 2027。本轮无新评价；TheDyrt 18；小红书候选 1 条（Henry Coe）深读确认与本园无关。 2026-12-16 复查：6/6 39、6/7 39、6/8 39、6/9 39、6/10 38、6/11 37、6/12 36、6/13 36、6/14 37、6/15 新放 37；旺季 May 18–Oct 4, 2027。本轮无新评价；TheDyrt 18。 2026-12-17 复查：6/7 39、6/8 39、6/9 39、6/10 38、6/11 37、6/12 36、6/13 36、6/14 37、6/15 37、6/16 新放 37；旺季 May 18–Oct 4, 2027。本轮无新评价；TheDyrt 18。 2026-12-18 复查：6/7 39、6/8 39、6/9 39、6/10 38、6/11 37、6/12 36、6/13 36、6/14 37、6/15 37、6/16 35、6/17 新放 37。本轮无新评价；TheDyrt 18。 2026-12-19 复查：6/7–6/17 不变，6/18 新放 35；6/19 例外 1 位 Available、余 NYR。本轮无新评价；TheDyrt 18。 2026-12-20 复查：6/19 首查 30 位；6/7–6/18 逐日 39、39、39、36、33、32、35、36、36、32、33、30；放号规则核实：单人位 6 个月滚动已放至 2027-06-19，下次 12-20 23:00 CST 放 6/20，团体位 12 个月至 2027-10-04。本轮无新评价；TheDyrt 18。 2026-12-21 复查：6/19 现 30（不变）；6/20 首查 39。本轮无新评价。 2026-12-22 复查：6/19 现 29（−1）；6/20 现 39（不变）；6/21 首查 37。本轮无新评价。 2026-12-23 复查：6/19 现 28；6/20 现 39；6/21 现 37；6/22 首查 35。本轮无新评价。 2026-12-24 复查：6/19 现 28；6/20 现 39；6/21 现 37；6/22 现 35；6/23 首查 34。本轮无新评价。 2026-12-25 复查：6/19 现 28；6/20 现 39；6/21 现 37；6/22 现 35；6/23 现 34；6/24 首查 35。本轮无新评价。 2026-12-26 复查：6/19 现 28；6/20 现 39；6/21 现 37；6/22 现 35；6/23 现 34；6/24 现 33；6/25 首查 31。本轮无新评价。 2026-12-27 复查：6/19 现 28；6/20 现 39；6/21 现 37；6/22 现 35；6/23 现 34；6/24 现 32；6/25 现 29；6/26 首查 27。本轮无新评价。 2026-12-28 复查：6/19 27、6/20 39、6/21 37、6/22 35、6/23 34、6/24 31、6/25 27、6/26 24。本轮无新评价。 2026-12-29 复查：6/19 27、6/20 39、6/21 37、6/22 35、6/23 34、6/24 31、6/25 26、6/26 23、6/27 33（首查/新放）。本轮无新评价。 2026-12-30 复查：6/19 27、6/20 39、6/21 37、6/22 35、6/23 34、6/24 31、6/25 26、6/26 22、6/27 32、6/28 32（首查/新放）。本轮无新评价。 2026-12-31 复查：6/19 26、6/20 39、6/21 37、6/22 35、6/23 34、6/24 31、6/25 26、6/26 22、6/27 32、6/28 31、6/29 32（首查/新放）。本轮无新评价。 2027-01-01 复查：6/19 26、6/20 38、6/21 36、6/22 35、6/23 34、6/24 31、6/25 25、6/26 21、6/27 32、6/28 31、6/29 32、6/30 28（正式入表）。本轮无新评价。 2027-01-02 复查：6/19 24、6/20 38、6/21 36、6/22 35、6/23 34、6/24 30、6/25 24、6/26 20、6/27 31、6/28 30、6/29 32、6/30 28、7/1 27（今晨放号首查入表）。本轮无新评价。",
  },
  {
    campId: 50,
    reason: "BC Parks 3 个月滚动窗口未开",
    checkNote: "6 月档期 2027-03-19 起、7 月 2027-04-03 起、8 月 2027-05-07 起、9 月 2027-06-04 起滚动开放，每天太平洋时间早 7 点放票 2026-12-07 复查：小红书/网页/官方路本轮无新评价。 2026-12-08 复查：小红书/网页/官方路本轮无新评价；BC Parks 公告总数 792、最新条目 2026-12-04。 2026-12-09 复查：小红书/网页/官方路本轮无新评价；BC Parks 公告总数 792、最新条目 2026-12-04。 2026-12-10 复查：小红书/网页/官方路本轮无新评价；BC Parks 公告总数 791，未变（12-09 轮 checkNote 记 792，相差 1 未定位）。 2026-12-11 复查：小红书/网页/官方路本轮无新评价；BC Parks 公告总数 791→794（12-10 新增 Elk Falls、Shannon Falls、Cultus Maple Bay，仅 Cultus 为站上 48 园之一）。 2026-12-12 复查：网页/官方路本轮无新评价/公告；TripAdvisor 重核 958/4.7。 2026-12-13 复查：本轮无新评价/公告；TripAdvisor 重核 958/4.7；BC 公告总数 793（−1）。 2026-12-14 复查：本轮无新评价/公告；TripAdvisor 仍 958/4.7；BC 公告总数 793 持平。 2026-12-15 复查：本轮无新评价/公告；TripAdvisor 仍 958/4.7；BC 公告总数 794（+1，系 Cultus Delta Grove）。 2026-12-16 复查：本轮无新评价/公告；TripAdvisor 仍 958/4.7；BC 公告总数 791（−3）。 2026-12-17 复查：本轮无新评价/公告；TripAdvisor 仍 958/4.7；BC 公告总数 790（−1）。 2026-12-18 复查：本轮无新评价/公告；TripAdvisor 958/4.7；BC 公告总数 790。 2026-12-19 复查：本轮无新评价/公告；TripAdvisor 958/4.7；BC 公告 790。 2026-12-20 复查：本轮无新评价/公告；TripAdvisor 958/4.7；BC 公告 790。 2026-12-21 复查：本轮无新评价/公告；TripAdvisor 958/4.7；BC 公告 790。 2026-12-22 复查：本轮无新评价/公告；TripAdvisor 958/4.7；BC 公告 790。 2026-12-23 复查：本轮无新评价/公告；TripAdvisor 958/4.7；BC 公告 796（+6 未定位）。 2026-12-24 复查：本轮无新评价/公告；TripAdvisor 958/4.7；BC 公告默认页 790 / sort=updated 页 796 口径不一致。 2026-12-25 复查：本轮无新评价/公告；TripAdvisor 958/4.7。 2026-12-26 复查：本轮无新评价/公告。 2026-12-27 复查：BC 3 个月窗口未开（6/19→2027-03-19）。本轮无新评价。 2026-12-28 复查：BC 3 个月窗口未开（6/19→2027-03-19）。本轮无新评价。 2026-12-29 复查：BC 3 个月窗口未开（6/19→2027-03-19）。本轮无新评价。 2026-12-30 复查：BC 3 个月窗口未开（6/19→2027-03-19）。本轮无新评价。 2026-12-31 复查：BC 3 个月窗口未开（6/19→2027-03-19）。本轮无新评价。 2027-01-01 复查：BC 3 个月窗口未开（6/19→2027-03-19）。本轮无新评价。 2027-01-02 复查：BC 3 个月窗口未开（6/19→2027-03-19）。本轮无新评价。",
  },
  {
    campId: 51,
    reason: "BC Parks 3 个月滚动窗口未开",
    checkNote: "6 月档期 2027-03-19 起、7 月 2027-04-03 起、8 月 2027-05-07 起、9 月 2027-06-04 起滚动开放，每天太平洋时间早 7 点放票 2026-12-07 复查：小红书/网页/官方路本轮无新评价；步道报告仍 11-27。 2026-12-08 复查：小红书/网页/官方路本轮无新评价；步道报告仍 2026-11-27 版。 2026-12-09 复查：小红书/网页/官方路本轮无新评价；步道报告仍 2026-11-27 版。 2026-12-10 复查：小红书/网页/官方路本轮无新评价；步道报告仍 2026-11-27 版。 2026-12-11 复查：小红书/网页/官方路本轮无新评价；步道报告仍 2026-11-27 版。 2026-12-12 复查：网页/官方路本轮无新评价/公告；Manning trail report 仍 Nov 27 版。 2026-12-13 复查：本轮无新评价；Manning trail conditions report 已更新为 December 11, 2026 版（昨日 Nov 27 版），详情已更新。 2026-12-14 复查：本轮无新评价；Manning trail conditions report 仍 December 11, 2026 版。 2026-12-15 复查：本轮无新评价；Manning trail conditions report 仍 December 11, 2026 版。 2026-12-16 复查：本轮无新评价；Manning trail conditions report 仍 December 11, 2026 版。 2026-12-17 复查：本轮无新评价；Manning trail conditions report 仍 December 11, 2026 版。 2026-12-18 复查：本轮无新评价；Manning 报告仍 December 11, 2026 版。 2026-12-19 复查：本轮无新评价；Manning trail report 更新为 December 18, 2026 版（PDF 未逐项比对）。 2026-12-20 复查：本轮无新评价；Manning trail report 仍 Dec 18 版、无更新。 2026-12-21 复查：本轮无新评价；Manning trail report 仍 Dec 18 版、无更新。 2026-12-22 复查：本轮无新评价；Manning trail report 仍 Dec 18 版、无更新。 2026-12-23 复查：本轮无新评价；Manning trail report 仍 Dec 18 版、无更新。 2026-12-24 复查：本轮无新评价；Manning trail report 仍 Dec 18 版。 2026-12-25 复查：本轮无新评价；trail report 未见新版（Dec 18 版）。 2026-12-26 复查：本轮无新评价；BC 公告无新发。 2026-12-27 复查：BC 3 个月窗口未开。本轮无新评价。 2026-12-28 复查：BC 3 个月窗口未开。本轮无新评价。 2026-12-29 复查：BC 3 个月窗口未开。本轮无新评价。 2026-12-30 复查：BC 3 个月窗口未开。本轮无新评价。 2026-12-31 复查：BC 3 个月窗口未开。本轮无新评价。 2027-01-01 复查：BC 3 个月窗口未开。本轮无新评价。 2027-01-02 复查：BC 3 个月窗口未开。本轮无新评价。",
  },
  {
    campId: 52,
    reason: "BC Parks 3 个月滚动窗口未开",
    checkNote: "6 月档期 2027-03-19 起、7 月 2027-04-03 起、8 月 2027-05-07 起、9 月 2027-06-04 起滚动开放，每天太平洋时间早 7 点放票 2026-12-07 复查：小红书/网页/官方路本轮无新评价；煮水通知仍 11-13。 2026-12-08 复查：小红书/网页/官方路本轮无新评价；煮水通知仍生效（Nov 13, 2026）。 2026-12-09 复查：小红书/网页/官方路本轮无新评价；沸水通知仍生效（Nov 13, 2026）。 2026-12-10 复查：小红书/网页/官方路本轮无新评价；沸水通知仍生效（Nov 13, 2026）。 2026-12-11 复查：官方新公告已加入详情（Dec 10, 2026：Maple Bay 小木屋区洗碗站更换中、暂不可用，附近水站有冷水）；沸水通知仍生效（Nov 13, 2026）。 2026-12-12 复查：网页/官方路本轮无新公告；Maple Bay 洗碗站公告（Dec 10）仍在列、煮沸水公告（Nov 13）仍生效。 2026-12-13 复查：本轮无新公告；Maple Bay 洗碗站公告（Dec 10）仍在列、煮沸水公告（Nov 13）仍生效。 2026-12-14 复查：本轮无新公告；Maple Bay 洗碗站公告（Dec 10）仍在列、煮沸水公告（Nov 13）仍生效。 2026-12-15 复查：新公告 1 项：Delta Grove 营地 Dec 14 当晚因风暴预报关闭（BC 公告总数 794）；Maple Bay 洗碗站 Dec 10 仍在列、煮沸水 Nov 13 仍生效；详情已更新。本轮无新评价。 2026-12-16 复查：Delta Grove Dec 14 单晚关闭已撤销未延长（BC 公告总数 791，昨 794）；Maple Bay 洗碗站 Dec 10 仍在列、煮沸水快照确认仍生效；详情已更新。本轮无新评价。 2026-12-17 复查：Maple Bay 洗碗站 Dec 10 仍在列、煮沸水快照确认仍生效；BC 公告总数 790。本轮无新评价。 2026-12-18 复查：新评价 1 条：小红书卡特橙橙🍊 2026-12-17「露营=大人版过家家⛺️」冬日生火烤肉帖（无设施细节），详情已更新；Maple Bay 洗碗站、煮沸水维持。 2026-12-19 复查：本轮无新评价；Maple Bay 洗碗站维持；煮沸水本轮快照未能再确认仍生效、与昨日口径出入待核。 2026-12-20 复查：本轮无新评价；煮沸水核清已解除（昨日「未能确认」口径作废，详情已更新）；Maple Bay 洗碗站 Dec 10 仍在列，Delta Grove 撤销维持。 2026-12-21 复查：本轮无新评价；煮沸水已解除维持，Maple Bay 洗碗站 Dec 10 仍在列。 2026-12-22 复查：本轮无新评价；煮沸水已解除维持，Maple Bay 洗碗站 Dec 10 仍在列。 2026-12-23 复查：本轮无新评价；煮沸水口径冲突新发现（BC Parks Nov 13 条仍 active vs Fraser Health Sep 25 表 Lifted，待裁决、不 claim 解除），Maple Bay 洗碗站 Dec 10 仍在列。 2026-12-24 复查：本轮无新评价；Nov 13 煮沸水条今日 exploreparks 第 1–8 页未再出现，无官方解除通知、不 claim 解除，待裁决，详情已更新。 2026-12-25 复查：本轮无新评价；煮沸水条仍未再出现、无官方解除通知，待裁决。 2026-12-26 复查：本轮无新评价；煮沸水条仍未出现、无解除通知。 2026-12-27 复查：BC 3 个月窗口未开；煮沸水条仍未出现、无解除通知。本轮无新评价。 2026-12-28 复查：BC 3 个月窗口未开；煮沸水条仍缺失、撤销日未确认。本轮无新评价。 2026-12-29 复查：BC 3 个月窗口未开；煮沸水条仍缺失、撤销日未确认。本轮无新评价。 2026-12-30 复查：BC 3 个月窗口未开；煮沸水条仍缺失、撤销日未确认。本轮无新评价。 2026-12-31 复查：BC 3 个月窗口未开；煮沸水撤销日仍未确认（camploon 12-30 快照仍列 boil water in effect，BC 官方现行清单仍无此条）。本轮无新评价。 2027-01-01 复查：BC 3 个月窗口未开；煮沸水撤销日仍未确认（camploon 12-30 快照仍列 boil water in effect，BC 官方现行清单仍无此条）。本轮无新评价。 2027-01-02 复查：BC 3 个月窗口未开；煮沸水撤销日仍未确认。本轮无新评价。",
  },
  {
    campId: 53,
    reason: "BC Parks 3 个月滚动窗口未开",
    checkNote: "6 月档期 2027-03-19 起、7 月 2027-04-03 起、8 月 2027-05-07 起、9 月 2027-06-04 起滚动开放，每天太平洋时间早 7 点放票 2026-12-07 复查：小红书/网页/官方路本轮无新评价；施工关闭 11-27 仍最新。 2026-12-08 复查：小红书/网页/官方路本轮无新评价；施工关闭 11-27 仍最新；53-xiaoyao 内容未确认（标题正文均空）为唯一内容层未闭环项。 2026-12-09 复查：小红书/网页/官方路本轮无新评价；施工关闭 11-27 仍最新；53-xiaoyao 内容未确认（标题正文均空）为唯一内容层未闭环项。 2026-12-10 复查：小红书/网页/官方路本轮无新评价；施工关闭 11-27 仍最新；53-xiaoyao 内容未确认；CDP 小红书兜底本轮撞上登录墙（cdp_xhs_login_required），下轮留意。 2026-12-11 复查：小红书/网页/官方路本轮无新评价；53-xiaoyao 内容未确认；CDP 小红书兜底连续两轮撞登录墙（cdp_xhs_login_required），不打扰用户重登。 2026-12-12 复查：网页/官方路本轮无新评价/公告；BC 公告总数 794 持平；小红书 CDP 连续三轮登录墙、53-xiaoyao 内容未确认（未打扰用户重登）。 2026-12-13 复查：本轮无新评价/公告；BC 公告总数 793（−1，Elk Falls 条下榜）；53-xiaoyao 已确认与 Golden Ears 相关（作者自述 gold creek）、无营地评价信息量，未闭环项关闭。 2026-12-14 复查：本轮无新评价/公告；BC 公告总数 793 持平；施工关闭 Nov 27 仍为最新公告。 2026-12-15 复查：本轮无新评价/公告；BC 公告总数 794；施工关闭 Nov 27 仍为最新公告。 2026-12-16 复查：本轮无新评价/公告；BC 公告总数 791；施工关闭 Nov 27 仍为最新公告。 2026-12-17 复查：新增 Dec 16 公告：北段（Alouette Lake 日间区/船坡道以北）Jan 11–Feb 8 车辆关闭修路（年份条内未明示，按上下文 2027 年），详情已更新；施工关闭 Nov 27 仍在列；BC 公告总数 790。本轮无新评价。 2026-12-18 复查：北段 Jan 11–Feb 8 车辆关闭公告原文未变、年份仍未明示；BC 公告总数 790。本轮无新评价。 2026-12-19 复查：北段 Jan 11–Feb 8 关闭条原文未变、年份仍未明示；BC 公告 790。本轮无新评价。 2026-12-20 复查：北段 Jan 11–Feb 8 关闭条原文未变、年份仍未明示；BC 公告 790。本轮无新评价。 2026-12-21 复查：北段 Jan 11–Feb 8 关闭条原文未变、年份仍未明示；BC 公告 790。本轮无新评价。 2026-12-22 复查：北段 Jan 11–Feb 8 关闭条原文未变、年份仍未明示；BC 公告 790。本轮无新评价。 2026-12-23 复查：北段 Jan 11–Feb 8 关闭条原文未变、年份仍未明示；BC 公告 796。本轮无新评价。 2026-12-24 复查：北段 Jan 11–Feb 8 关闭条原文未变、年份仍未明示。本轮无新评价。 2026-12-25 复查：北段 Jan 11–Feb 8 关闭条 Dec 16 版、年份仍未明示。本轮无新评价。 2026-12-26 复查：北段 Jan 11–Feb 8 关闭年份确认 2027。本轮无新评价。 2026-12-27 复查：BC 3 个月窗口未开。小红书新帖 Kiki&Kyra的半夏时光《GOLDEN EARS PARK》Dec 26 阴雨徒步，已入详情。 2026-12-28 复查：BC 3 个月窗口未开。本轮无新评价。 2026-12-29 复查：BC 3 个月窗口未开。本轮无新评价。 2026-12-30 复查：BC 3 个月窗口未开。本轮无新评价。 2026-12-31 复查：BC 3 个月窗口未开。本轮无新评价。 2027-01-01 复查：BC 3 个月窗口未开。本轮无新评价。 2027-01-02 复查：BC 3 个月窗口未开。本轮无新评价。",
  },
  {
    campId: 10,
    reason: "每年 1 月 1 日开放当年预订",
    checkNote: "CampLife 每年 1 月 1 日开放当年 2 月 1 日–10 月 31 日预订；可订位 16–39、50–68、71–73 号，其余先到先得 2026-12-07 复查：小红书/网页/官方路本轮无新评价；TheDyrt 仍 55 条/4.8 分。 2026-12-08 复查：小红书/网页/官方路本轮无新评价；TheDyrt 仍 55 条/4.8 分。 2026-12-09 复查：小红书/网页/官方路本轮无新评价；TheDyrt 仍 55 条/4.8 分。 2026-12-10 复查：小红书/网页/官方路本轮无新评价；TheDyrt 仍 55 条/4.8 分。 2026-12-11 复查：小红书/网页/官方路本轮无新评价；TheDyrt 仍 55 条/4.8 分。 2026-12-12 复查：网页/官方路本轮无新评价；TheDyrt 55（Nov 25）。 2026-12-13 复查：本轮无新评价；TheDyrt 55（Nov 25）。 2026-12-14 复查：本轮无新评价；TheDyrt 55（Nov 25）。 2026-12-15 复查：本轮无新评价；TheDyrt 55（Nov 25）。 2026-12-16 复查：本轮无新评价；TheDyrt 55（Nov 25）。 2026-12-17 复查：本轮无新评价；TheDyrt 55（Nov 25）。 2026-12-18 复查：本轮无新评价；TheDyrt 55。 2026-12-19 复查：本轮无新评价；TheDyrt 55。 2026-12-20 复查：本轮无新评价；TheDyrt 55。 2026-12-21 复查：本轮无新评价。 2026-12-22 复查：本轮无新评价。 2026-12-23 复查：本轮无新评价。 2026-12-24 复查：本轮无新评价/公告。 2026-12-25 复查：本轮无新评价/公告。 2026-12-26 复查：本轮无新评价/公告；小红书严格新 1 条为洛杉矶酒店帖、无关。 2026-12-27 复查：2027-01-01 开放当年预订，窗口未开。本轮无新评价。 2026-12-28 复查：2027-01-01 开放当年预订，窗口未开。本轮无新评价。 2026-12-29 复查：2027-01-01 开放当年预订，窗口未开。本轮无新评价。 2026-12-30 复查：2027-01-01 开放当年预订，窗口未开。本轮无新评价。 2026-12-31 复查：2027-01-01 开放当年预订，窗口未开、无新公告（县官网挂 2027-01-01 生效费率表：县外非水电 $48/水电 $59、县内 $37/$43、预订费 $15，无发布日期）。本轮无新评价。 2027-01-01 复查：CampLife 实测未开窗，页面原文 Reservations open on January 1, 2027 at 12:01 am Pacific Time（美西 1/1 00:01、北京时间 1/1 16:01 开放），开放后首查 15 周六。本轮无新评价。 2027-01-02 复查：2027 年预订已开放（2027-01-01 00:01 PT 生效），但 CampLife 强制 register/login 后才给空位——游客 UI 改日期、页内直调 availability API（6/19、6/26 均 HTTP 400 register 报错）、VM 直连（连接失败）三路均被拦，15 个周六（6/19–9/25 含 7/31）本轮未查到，非订满、非未开窗；需用户 CampLife 账号登录后首查逐号，站上原有行暂不动。本轮无新评价。",
  },
  {
    campId: 2,
    reason: "华盛顿州立公园 9 个月窗口已开，在盯盘范围",
    checkNote: "2026-11-26 复查：200–248 号段已证实不存在（live 系统仅 1–33、95–131 与 35–94 两环），本站旧条目已全部下架；活查可计位 6/19=42、6/26=63、7/3=24、7/10=51、7/17=15、7/24=33、8/7=39、8/14=3、8/21=65（9 个周末均有位，无订满）；逐号清单（1–131 编号）待明日浏览器轮重抓；2026-11-27 复查：活查每个周六 39–65 个可计位（1–131 环），站上条目缺失（11-26 误删 200–248 假环时整园条目被删）；逐号清单因会话压缩丢失未落盘，11-28 轮重抓后补加；2026-11-30 8/28 现查：202–248 号段 23 位（全水电：$51×11、$46×11、$41×1）可订、202 号已测到复核页——与 11-26“200–248 不存在”的结论直接冲突，以本次 cart 验证为准，11-26 结论待复核；1–131 环 8/28 未出现，下轮点 View more 确认; 2026-12-03 说明：米勒西尔瓦尼亚本轮浏览器任务 A 未覆盖（报告中无此园），站上条目仍缺失（仅 8/28 有 202–248 号段 18 位），下轮补查；另注意本站 2 号 checkNote 里混入 12-01 的 Mazama/Kachess 段落（错位粘贴，待清理、不影响条目）; 2026-12-04 复查 (浏览器任务 A，首次全量补查)：7/10、7/17、7/24、8/7、8/21 新有位 (3/1/2/7/3 位，条目已加)；8/28 18->15 (212、220、246 已订)；6/19、6/26、7/3、8/14 订满 (记入 soldOutWeekends)；200-248 环全水电 2026-12-05 复查：6/19 订满（实核无位），6/26、7/3 仅 229 号 ADA-only（仍按订满；针对性复查已确认 7/3 229 号 Restrictions、230 号不可订）；7/10 与站上一致（220、230、248 号）；9/4 首查 10 位（230 号 $51、237–244 号，229 号 ADA-only 未列）；9/11、9/18、9/25 搜索显示有位、窗口未开，待放号后现查；7/31 订满。 2026-12-06 复查：6/19、7/31、8/14 订满；6/26、7/3 仅 229 号 ADA-only（仍按订满）；9/4 9→8 位（242 号已订；229 号 ADA-only 未列）；soldOutWeekends 已补记 6/19、6/26、7/3、7/31、8/14（12-04 轮称已记入、实际为空，已恢复）；checkNote 里错位的 12-01 Mazama/Kachess 段落已清理（Kachess 113 位总数已在 54 号有记；Mazama 215/94 结构口径已移回 23 号）。 2026-12-07 复查：7/10 248 号已订、227 号退订回补（227 号费率按同环 220 号样例 $46、未逐号核对）；8/7 243 号退订回补（水电 $51）；9/4 与站上一致（8 位）。 2026-12-08 复查：8/7 243 号已订；其余周末与站上一致。 2026-12-09 复查：7/17 已订满（232 号已订，条目已删并记入 soldOutWeekends）；8/28 248 号已订；其余周末与站上一致。 2026-12-10 复查：与站上一致，无变化。 2026-12-11 复查：8/7 242 号已订（现 6 位）；9/4 240、241、244 号已订（现 5 位）；其余周末与站上一致。 2026-12-12 复查：9/11 首查 35 位（Sites 200–248 环，未逐号列、下轮补枚举）；其余周末与站上一致。网页/官方路本轮无新评价；TheDyrt 35；RV LIFE \"16\" 仍未定位（需浏览器直读）。 2026-12-13 复查：8/14 213 号退订回补（条目已加回、移出 soldOutWeekends，现 1 位）；9/11 现 34 位、逐号清单已补齐（201、204–206、212–218、220–227、230、232–234、237–240、242–248）；其余周末与站上一致。本轮无新评价；TheDyrt 35；RV LIFE 16 仍未定位（需浏览器直读）。 2026-12-14 复查：8/14 213 号已订、订满（条目已删、记入 soldOutWeekends）；其余周末与站上一致。本轮无新评价；TheDyrt 35；RV LIFE 16 仍未定位（需浏览器直读）。 2026-12-15 复查：8/7 230、231 已订（现 4 位）；8/14 232 退订回补（条目已加回、移出 soldOutWeekends）；8/21 225 已订（现 2 位）；8/28 202 已订（现 13 位）。本轮无新评价；TheDyrt 35；RV LIFE 16 仍未定位。 2026-12-16 复查：13 周六计数与站上全一致。本轮无新评价；TheDyrt 35；RV LIFE 16 仍未定位。 2026-12-17 复查：7/10 227 号已订（现 220、230 两位）；8/7 222 号已订（现 3 位）；8/21 226 号已订（现 218 号 1 位）。本轮无新评价；TheDyrt 35；RV LIFE 16 仍未定位。 2026-12-18 复查：8/7 220 号已订（现 225、233 两位）；其余与站上一致。本轮无新评价；TheDyrt 35；RV LIFE 16 仍未定位。 2026-12-19 复查：13 周六不变；9/18 首查 33 位入站。本轮无新评价；TheDyrt 35；RV LIFE 16 仍未定位。 2026-12-20 复查：14 周六全不变。本轮无新评价；TheDyrt 35；RV LIFE 16 仍未定位。 2026-12-21 复查：8/7 现 3/1（233 已订，现仅 225 非 ADA）；其余格不变。本轮无新评价。 2026-12-22 复查：14 周六计数全不变；全园关闭公告（Dec 21 发布，停电+道路关闭，无重开日期）入详情。本轮无新评价。 2026-12-23 复查：14 周六计数全不变；全园关闭公告（Dec 21 发布）未撤销、无重开日期。本轮无新评价。 2026-12-24 复查：14 周六计数全不变；全园关闭公告未撤销、无重开日期。本轮无新评价。 2026-12-25 复查：7/17 现 0（229 ADA-only 亦无，仍订满）；其余 13 格不变；全园关闭公告未撤销、无重开日期。本轮无新评价。 2026-12-26 复查：8/28 现 13/12（244 已订）；其余格不变；全园关闭公告 Posted Dec 21、Ends Dec 26 仍在、无明确重开时刻；9/25 库存 40/38 明日首查。本轮无新评价。 2026-12-27 复查：9/25 首查 40/38 入站；8/14 现 218 号、9/11/9/18 清单更新。全园关闭延期至 Dec 27。本轮无新评价。 2026-12-28 复查（原始/非 ADA）：6/19 0、6/26 1/0、7/3 1/0、7/10 0、7/17 0、7/24 2/2、7/31 0、8/7 3/1、8/14 1/1、8/21 3/1、8/28 13/12、9/4 6/5、9/11 35/33、9/18 34/33、9/25 39/37。7/10 新订满删格、6/19 补记 soldOut；关闭横幅未见、全园关闭 Ends Dec 27 到期未见延期（未确认）。本轮无新评价。 2026-12-29 复查（原始/非 ADA）：6/19 0、6/26 1/0、7/3 1/0、7/10 0、7/17 0、7/24 2、7/31 0、8/7 3/1、8/14 1、8/21 3/1、8/28 13/12、9/4 6/5、9/11 35/33、9/18 33/32、9/25 40/38。全园关闭横幅已消失，仅 131 号对面洗手间关闭（10/1–5/15）；官方 park-finder 12-28 仍列 Closed，两说并列、重开未官方确认。本轮无新评价。 2026-12-30 复查（原始/非 ADA）：6/19 0、6/26 1/0、7/3 1/0、7/10 0、7/17 0、7/24 2、7/31 0、8/7 3/1、8/14 1、8/21 3/1、8/28 13/12、9/4 6/5、9/11 36/34、9/18 31/30、9/25 40/38。全园关闭横幅仍无，仅 131 号对面洗手间关闭（10/1–5/15）；官方 alerts 全关条已消失、park-finder 12-29 关闭名单已移出本园（昨日仍列 Closed），重开以关闭条消失判定、无单独重开公告。本轮无新评价。 2026-12-31 复查（原始/非 ADA）：6/19 0、6/26 1/0、7/3 1/0、7/10 0、7/17 0、7/24 1、7/31 0、8/7 3/1、8/14 1、8/21 3/1、8/28 13/12、9/4 6/5、9/11 36/34、9/18 31/30、9/25 39/37。7/24 的 216、9/25 的 233 被订走；全园关闭横幅仍无，官方 alerts 现仅 Burn Ban Level 2，无关闭条。本轮无新评价。 2027-01-01 复查（原始/非 ADA）：6/19 0、6/26 1/0、7/3 1/0、7/10 0、7/17 0、7/24 1、7/31 0、8/7 3/1、8/14 1、8/21 3/1、8/28 13/12、9/4 6/5、9/11 36/34、9/18 31/30、9/25 39/37。15 周六计数与逐号清单与昨日完全一致；官方 alerts 现仅 Burn Ban Level 2，无关闭条。本轮无新评价。 2027-01-02 复查（原始/非 ADA）：6/19 0、6/26 1/0、7/3 1/0、7/10 0、7/17 0、7/24 1、7/31 0、8/7 3/1、8/14 1、8/21 3/1、8/28 12/11、9/4 6/5、9/11 36/34、9/18 31/30、9/25 38/36。8/28 的 241、9/25 的 242 被订走，其余 13 个周六计数与逐号清单不变；全园关闭横幅仍无，官方 alerts 仅 Burn Ban Level 2（parks.wa.gov 园页为 2026-12-21 crawl 缓存版、非实时）。本轮无新评价。",
    soldOutWeekends: ["2027-06-26", "2027-07-03", "2027-07-31", "2027-07-17", "2027-07-10", "2027-06-19"],
  },
  {
    campId: 9,
    reason: "华盛顿州立公园 9 个月窗口已开，在盯盘范围",
    checkNote: "2026-11-24 复查：与站上大体一致；7/3 仅 Loop B、8/7 仅 Loop A，其余周末 A、B 环均有位；7/24、8/21 各减 Loop B 59 号；2026-11-27 本轮未查（浏览器会话中断），仍为 2026-11-26 数据；下轮优先补查；2026-11-30 8/28 现查：15 位可订（A 区 6、B 区 9），B 区 64 号已测到复核页；本次所列“水电”位浏览器标为仅供电（Electric），站内措辞待统核；2026-11-30 7 园复核：7/3、8/7 订满；B 环 44–50 号为步行帐篷位/圆顶小屋、不可订 RV（已从各周末条目删除）；本次所列“水电”位浏览器标为仅供电（Electric），站内措辞待统核；逐号清单已按本次现查全量更新; 2026-12-01 复查：Loop A 14、15 号细查确认仅供电（Electric Hook-ups，30 Amps，$51，无水接驳），站上全部“水电”标签已统核为“供电”（Loop B 同园仅供电口径，11-30 8/28 现查亦同）；7/3、8/7 订满不变; 2026-12-03 复查（浏览器任务 A）：6/19 9→7、6/26 6→5、7/10 7→5、7/24 5→4、8/21 8→5、8/28 15→14（均按 live 全量更新）；7/17、8/14 与站上一致；7/3、8/7 仍订满；Loop A 1 号 ADA-only 不计; 2026-12-04 复查 (浏览器任务 A)：7/24 Loop A 15、Loop B 43 已订，新增 58、60 号 (总数不变)；其余与站上一致；7/3、8/7 仍订满；Loop A 1 号 ADA-only 不计 2026-12-05 复查：7/3、8/7 订满；其余周末 A/B 环有位；9/4 首查 11 位（A 环 10、12–15 号，B 环 35–38、58 号；1 号 ADA-only 未列）；9/11、9/18、9/25 搜索显示 A/B 环有位、窗口未开，待放号后现查；7/31 A/B 环均有位（替补周末、无条目）。 2026-12-06 复查：9/4 与站上一致（A 10、12–15 号、B 35–38、58 号；1 号 ADA-only 未列）；6/26 本轮环路筛查显示订满，与 12-05“Loops A、B 有位”及站上条目矛盾（9 园同日全满不可信，疑为本轮 6/26 单日筛查误差），条目未删、下轮针对性复核 6/26；7/3、8/7 订满。 2026-12-07 复查：8/7 退订回补 Loop B 38、43、58、62 号（条目已加、8/7 已从 soldOutWeekends 移除）；8/14 退订回补 Loop B 58、61、62 号；8/28 Loop A 5 号已订；9/4 Loop B 36、37 号已订。 2026-12-08 复查：8/7 已订满（Loop B 38、43、58、62 号均已订，条目已删、8/7 已记入 soldOutWeekends）；8/14 Loop B 58、61、62 号已订；8/21 Loop A 16 号已订；9/4 Loop B 35 号已订。TheDyrt 计数 23–27（+4），工作假说为旧重复 listing并入主计数，未证实、只记录。 2026-12-09 复查：与站上一致，无变化；8/7 仍订满。 2026-12-10 复查：9/4 B 38 号已订（现 6 位，ADA-inclusive 口径；三园全员 ADA 标注，严格非 ADA 过滤为 0 不是订满）；其余周末与站上一致。 2026-12-11 复查：初读环路误读已纠正——A/B 两行实为两个环（非两个营位）；剩余 9 个周六已站内逐号复核，全部 11 个已开周末 + 替补 7/31 与 12-10 基线完全一致（7、5、0、5、1、4、0、5、4、13、6；7/31 为 B 38、39、58 号 3 位），数据不动；唯一变动仍是 9/4 B 38 号（12-08/12-09 轮有位、12-10 基线前已订）。 2026-12-12 复查：与站上一致，无变化（今日 ADA-inclusive 计数含 Loop A 1 号 ADA-only，剔除后各周末与站上逐号一致）；9/11 首查 28 位（A 环 14、B 环 14；1 号 ADA-only 未列）。网页/官方路本轮无新评价；TheDyrt 27（23→27 假说仍未证实）。 2026-12-13 复查：6/19 A 15、16、B 43 已订（站口径现 4 位：A 14、B 38、58、62；A 1 号 ADA-only 排除）；8/7 A 14 号退订回补（条目已加回、移出 soldOutWeekends，站口径 1 位）；9/11 B 34、36 已订（站口径现 26 位，A 1 号 ADA-only 排除）；其余周末与站上一致。本轮无新评价；TheDyrt 27（23→27 假说仍未证实）。 2026-12-14 复查：6/19 A 15、16 退订回补（站口径现 6 位：A 14–16、B 38、58、62；A 1 号 ADA-only 排除）；替补 7/31 现 A 4、B 38、39、58（站上无 7/31 块）；9/4 A 13、14 已订（站口径现 4 位）；其余周末与站上一致。本轮无新评价；TheDyrt 27（23→27 假说仍未证实）。 2026-12-15 复查：替补 7/31 A 4 已订（现 B 38、39、58，站上无 7/31 块）；其余周末与站上一致。本轮无新评价；TheDyrt 27（23→27 假说仍未证实）。 2026-12-16 复查：8/14 Loop A 13 已订（现 4 位）；替补 7/31 现 B 38、39、58 不变。本轮无新评价；TheDyrt 27（23→27 假说仍未证实）。 2026-12-17 复查：13 周六与站上全一致。本轮无新评价；TheDyrt 27（23→27 假说仍未证实）。 2026-12-18 复查：8/14 Loop A 6 号已订（现 3 位）；8/21 补核现 4 位（A 11、B 34、43、62，清单已更正）；9/4 Loop A 10 号已订（现 3 位）。本轮无新评价；TheDyrt 27（23→27 假说仍未证实）。 2026-12-19 复查：6/26 Loop A 14、15 与 Loop B 58 已订（现 B 61、62 两位）；9/18 首查 34 位入站。本轮无新评价；TheDyrt 27。 2026-12-20 复查：14 周六全不变。本轮无新评价；TheDyrt 27；小红书严格新 1 条为圣地亚哥 Pacific Beach 帖、深读确认无关。 2026-12-21 复查：14 周六全不变。本轮无新评价。 2026-12-22 复查：14 周六全不变。本轮无新评价。 2026-12-23 复查：7/10 现 4（Loop A 10 已订）；8/21 现 6/5（A 1、B 19 回补）；8/28 现 17/16（A 1、6、B 17、19 回补）；9/18 现 35/33（清单暂留）；其余格不变。本轮无新评价。 2026-12-24 复查：14 格全不变。本轮无新评价。 2026-12-25 复查：7/10 现 3（B 38 已订）；8/14 现 4（A 13 回补）；其余格不变。本轮无新评价。 2026-12-26 复查：8/21 现 6/5（A 1 为 ADA-only）；8/28 现 16/15（A 1、6 已订）；其余格不变；9/25 库存 40/39 明日首查。本轮无新评价。 2026-12-27 复查：9/25 首查 39/38 入站；8/28 B17 已订。本轮无新评价。 2026-12-28 复查（原始/非 ADA）：6/19 7/6、6/26 2/2、7/3 0、7/10 3/3、7/17 1/1、7/24 5/4、7/31 4/3、8/7 3/2、8/14 4/4、8/21 4/4、8/28 17/16、9/4 4/4、9/11 27/26、9/18 35/33、9/25 39/38。本轮无新评价。 2026-12-28 第二遍：逐号清单已对齐入站（14 格；7/31 无条目、只记计数），more 占位已清。 2026-12-29 复查（原始/非 ADA）：6/19 7/6、6/26 2、7/3 0、7/10 3、7/17 1、7/24 5/4、7/31 4/3、8/7 1、8/14 4、8/21 5/4、8/28 18/17、9/4 4、9/11 27/26、9/18 35/33、9/25 39/38。清单逐号定版。本轮无新评价。 2026-12-30 复查（原始/非 ADA）：6/19 7/6、6/26 2、7/3 0、7/10 3、7/17 1、7/24 5/4、7/31 4/3、8/7 1、8/14 4、8/21 4/3、8/28 18/17、9/4 4、9/11 27/26、9/18 35/33、9/25 39/38。清单逐号定版。本轮无新评价。 2026-12-31 复查（原始/非 ADA）：6/19 6/5、6/26 2、7/3 0、7/10 3、7/17 1、7/24 5/4、7/31 4/3、8/7 0、8/14 4、8/21 3/2、8/28 16/15、9/4 4、9/11 27/26、9/18 35/33、9/25 39/38。8/7 的 A14 被订走归零记 soldOut；6/19 B62、8/21 B34、8/28 B18、B19 被订走；清单逐号定版。本轮无新评价。 2027-01-01 复查（原始/非 ADA）：6/19 6/5、6/26 1、7/3 0、7/10 2、7/17 1、7/24 5/4、7/31 4/3、8/7 0、8/14 4、8/21 3/2、8/28 16/15、9/4 4、9/11 27/26、9/18 35/33、9/25 37/36。6/26 B61、7/10 A16、9/25 A8、B17 被订走；清单逐号定版。本轮无新评价。 2027-01-02 复查（原始/非 ADA）：6/19 6/5、6/26 0、7/3 0、7/10 1、7/17 1、7/24 4/3、7/31 4/3、8/7 0、8/14 3、8/21 3/2、8/28 16/15、9/4 3、9/11 27/26、9/18 34/32、9/25 37/36。6/26 B62 被订走（该周六订满记 soldOut）、7/10 B39、7/24 B37、8/14 A4、9/4 B26、9/18 B25 被订走；8/28 B26 没了、B39 回补（16/15 不变）；清单逐号定版。本轮无新评价。",
    soldOutWeekends: ["2027-07-03", "2027-08-07", "2027-06-26"],
  },
  {
    campId: 16,
    reason: "华盛顿州立公园 9 个月窗口已开，在盯盘范围",
    checkNote: "2026-11-23 复查：与站上一致；6/19、6/26、7/10、7/17、7/24、8/21 有位；7/3、8/7、8/14 订满；A 区 7–10、21–25、101–110 号 2027 春夏须 2027-04-01 7:00 起订，D 区不可订；北防波堤 2027-01-01–2029-11-30 关闭；2026-11-26 复查：活查可计位 6/19=2、7/10=3、7/17=1、8/21=1（站上 3、3、1、1；6/19 少 1 位、逐号待核）；A/D 环当前系统显示 Non-Reservable，仅 B/C 环可订（站上条目均为 B/C 环，一致）；逐号清单待明日浏览器轮重抓；2026-11-27 复查：6/19 park 级 'No Available Sites' 下点 View more 后现出 Site B、C 有位（方法发现：park 级空位提示可能藏环）；逐号清单待下轮重抓；2026-11-30 8/28 现查：park 级 'No Available Sites'（RV 与 Van/Camper 两种搜法），未点 View more 复核，暂按订满记、待复核; 2026-12-01 复查：6/19 仅余 B 95（$43 无接驳，站上原 $51 水电已纠正）、C 133（$43），153 号已订走（解决 11-26“6/19 活查 2 位 vs 站上 3 位”之差）；7/10 拆行：69 号 $51 水电、93/94 号 $43 无接驳（站上原三位同列 $51 水电已纠正）；8/21 真订满（154 号已订走，条目已删、记入 soldOutWeekends）；8/28 View more 深度验证真订满（C 环 121–125 均 Unavailable，A/B/D 环 Non-Reservable）；7/3、8/7、8/14、8/28 订满不变; 2026-12-02 复查：8/21 仍订满、无退订; 2026-12-03 复查（浏览器任务 A）：8/7 非订满（Loop B 69 号 $51 水电，已加条目并从 soldOutWeekends 移除）；7/3、8/14、8/21、8/28 仍订满；6/19、6/26、7/10、7/17、7/24 与站上一致; 2026-12-04 复查 (浏览器任务 A)：8/7 新订满 (69 号已订，条目已删、记入 soldOutWeekends；12-03 刚报的取消位已被订走)；其余订满周末仍订满；6/19、6/26、7/10、7/17、7/24 与站上一致 2026-12-05 复查：7/31、8/7、8/14、8/21、8/28 订满；9/4 订满（已记入 soldOutWeekends）；9/11 搜索显示 124 位（A 29、B 36、C 59，禁订位未出现）、窗口未开，待 12-11 放号后现查；9/18、9/25 搜索显示各环有位、窗口未开。 2026-12-06 复查：9/4 与站上一致（C 21、24–26、30 号、B 5、7、10–12、15、17 号）；6/26 本轮环路筛查显示订满，与 12-05“Loops B、C 有位”矛盾（疑为本轮 6/26 单日筛查误差），下轮针对性复核 6/26；7/31、8/7、8/14、8/21、8/28、9/4 订满。 2026-12-07 复查：与站上一致，无变化；7–10、21–25、101–110 号位 2027 年春夏禁订、2027-04-01 07:00 PT 起放，North Jetty 2027-01-01 至 2029-11-30 关闭。 2026-12-08 复查：6/26 C 142 号已订；未在禁订范围出现可订位；7–10、21–25、101–110 号位 2027 年春夏禁订、2027-04-01 07:00 PT 起放，North Jetty 2027-01-01 至 2029-11-30 关闭。 2026-12-09 复查：8/7 B 87 号退订回补（条目已加并移出 soldOutWeekends）；未在禁订范围出现可订位；7–10、21–25、101–110 号位 2027 年春夏禁订，2027-04-01 07:00 PT 起放，North Jetty 2027-01-01 至 2029-11-30 关闭。 2026-12-10 复查：8/7 新订满（B 87 号已订，条目已删并记入 soldOutWeekends）；未在禁订范围出现可订位。 2026-12-11 复查：8/14 Loop B 112 号退订回补（新条目、现 1 位，已从 soldOutWeekends 移除；接驳/费率按环路样例、未逐号核对）；其余周末与站上一致；7-10、21-25、101-110 号位 2027 年春夏禁订、2027-04-01 07:00 PT 起放；North Jetty 2027-01-01 至 2029-11-30 关闭。 2026-12-12 复查：9/11 首查 12 位（C 环 121、124、129、143、148、149、168，B 环 74、81、87、100、120；禁订位未出现）；其余周末与站上一致；7-10、21-25、101-110 号 2027-04-01 07:00 PT 起放，North Jetty 关闭至 2029-11-30。网页/官方路本轮无新评价；TheDyrt 95。 2026-12-13 复查：8/7 六位退订回补（Loop C 132、134、135、136、138，Loop B 100；条目已加回、移出 soldOutWeekends）；9/11 C 148、B 74、120 已订（现 9 位）；7-10、21-25、101-110 号 2027-04-01 07:00 PT 起放，North Jetty 关闭至 2029-11-30。本轮无新评价；TheDyrt 95。 2026-12-14 复查：8/7 Loop C 135 已订（现 5 位）；9/11 Loop C 129 已订（现 8 位）；7-10、21-25、101-110 号 2027-04-01 07:00 PT 起放，North Jetty 关闭至 2029-11-30。本轮无新评价；TheDyrt 95。 2026-12-15 复查：8/7 现 8 位（Loop C 131、137、139、140 回补、134 已订，抽查补核确认）；9/11 Loop C 143 已订（现 7 位，抽查补核清单为准）；禁订号未出现，North Jetty 关闭至 2029-11-30。本轮无新评价；TheDyrt 95。 2026-12-16 复查：替补 7/31 现 Loop C 129 号 1 位；8/7 Loop C 131、132、136、140 已订（现 4 位）；9/11 Loop C 149、168 已订（现 5 位）；North Jetty 关闭起始日更正为 2027-02-01（WA 警示 Dec 15 版，至 2029-11-30），详情已更新；禁订号未出现。本轮无新评价；TheDyrt 95。 2026-12-17 复查：9/11 Loop C 149、168 回补（现 7 位）；禁订号未出现；North Jetty 2027-02-01 关闭维持。本轮无新评价；TheDyrt 95。 2026-12-18 复查：13 周六与站上全一致，禁订号未出现；North Jetty 2027-02-01 关闭维持。本轮无新评价；TheDyrt 95。 2026-12-19 复查：13 周六不变，禁订号未出现；9/18 首查 44 位入站；North Jetty 关闭维持。本轮无新评价；TheDyrt 95。 2026-12-20 复查：14 周六全不变，禁订号未出现；North Jetty 关闭维持。本轮无新评价；TheDyrt 95。 2026-12-21 复查：9/11 现 6（Loop B 100 已订）；9/18 现 42（B 93、113 已订）；禁订号未出现，North Jetty 关闭维持。本轮无新评价。 2026-12-22 复查：14 格全不变，禁订号未出现，North Jetty 关闭维持。本轮无新评价。 2026-12-23 复查：仅 8/7 现 3（C 139 已订）；其余格不变，禁订号未出现，North Jetty 关闭维持。本轮无新评价。 2026-12-24 复查：7/24 现 8、8/7 现 2（C 138 已订）；其余格不变，禁订号未出现，North Jetty 关闭维持；新博客 Dec 23 清单文涉本园（非评价）。本轮无新评价。 2026-12-25 复查：9/11 现 4（B 81、87，C 137、140）；9/18 现 41（B 111 已订）；其余格不变，禁订号未出现；新指南 rv-guy Dec 24（非评价，入站待裁）。本轮无新评价。 2026-12-26 复查：6/19 现 1（B 95 已订）；9/11 现 5（B 81、87，C 121、124、168；C 137、140 已订，复核定版）；其余格不变，禁订号未出现；9/25 库存 97/96 明日首查。本轮无新评价。 2026-12-27 复查：9/25 首查 84/83 入站；8/7 C168 回补；禁订号未出现。本轮无新评价。 2026-12-28 复查（原始/非 ADA）：6/19 1、6/26 3、7/3 0、7/10 3、7/17 1、7/24 7、7/31 1、8/7 4、8/14 1、8/21 0、8/28 0、9/4 0、9/11 4、9/18 40/40、9/25 76/75。本轮无新评价。 2026-12-28 第二遍：逐号清单已对齐入站（14 格；7/31 无条目、只记计数），more 占位已清。 2026-12-29 复查（原始/非 ADA）：6/19 1、6/26 3、7/3 0、7/10 2、7/17 1、7/24 7、7/31 2、8/7 2、8/14 1、8/21 2、8/28 0、9/4 0、9/11 3、9/18 40、9/25 66/65。8/21 回补 C161、165（移出 soldOut）；侵蚀禁订号未出现，North Jetty 关闭维持。本轮无新评价。 2026-12-30 复查（原始/非 ADA）：6/19 0、6/26 3、7/3 0、7/10 2、7/17 0、7/24 7、7/31 2、8/7 2、8/14 3、8/21 2、8/28 0、9/4 0、9/11 3、9/18 37、9/25 65/64。6/19 C133、7/17 C161 订满删格记 soldOut；8/14 回补 C126、127；侵蚀禁订号未出现，North Jetty 关闭维持。本轮无新评价。 2026-12-31 复查（原始/非 ADA）：6/19 0、6/26 3、7/3 0、7/10 2、7/17 0、7/24 7、7/31 2、8/7 2、8/14 1、8/21 1、8/28 2、9/4 0、9/11 3、9/18 34、9/25 64/63。8/28 新增 B93、B98（0→2 回补，移出 soldOut）；8/14 C126、127，8/21 C161，9/18 C153、154、156，9/25 B97 被订走；侵蚀禁订号未出现，North Jetty 关闭维持。本轮无新评价。 2027-01-01 复查（原始/非 ADA）：6/19 0、6/26 3、7/3 0、7/10 2、7/17 0、7/24 7、7/31 1、8/7 2、8/14 0、8/21 1、8/28 1、9/4 0、9/11 3、9/18 34、9/25 61/60。7/31 B97、8/14 B112（该周六订满归零记 soldOut）、8/28 B93、B98 被订走而 C171 回补（8/28 仍 1 位）、9/25 A44、A45、A51 被订走；侵蚀禁订号 7-10、21-25、101-110 本轮原始显示 Available、已按口径剔除不计，North Jetty 关闭维持。本轮无新评价。 2027-01-02 复查（原始/非 ADA）：6/19 0、6/26 3、7/3 0、7/10 2、7/17 0、7/24 7、7/31 1、8/7 2、8/14 0、8/21 0、8/28 0、9/4 0、9/11 3、9/18 31、9/25 57/56。8/21 C165、8/28 C171 被订走（两周六订满记 soldOut），9/18 B100、B119、B120，9/25 C141、C156、C157、C158 被订走；侵蚀禁订号 7-10、21-25、101-110 本轮 15 个周六均未出现在可订集合、按口径剔除不计，North Jetty 关闭维持。本轮无新评价。",
    soldOutWeekends: ["2027-07-03", "2027-09-04", "2027-06-19", "2027-07-17", "2027-08-14", "2027-08-21", "2027-08-28"],
  },
  {
    campId: 40,
    reason: "华盛顿州立公园 9 个月窗口已开，在盯盘范围",
    checkNote: "2026-11-24 复查：6/26、7/10、7/17、7/24、8/7、8/14、8/21 有位；6/19、7/3 订满；Loop A 2、3、4、26 号（7/17）与 Loop B 35 号（7/24）新增；2026-11-24 新增位未逐号核对接驳/ADA：Loop A 2、3、4、26、Loop B 35 号；2026-11-26 复查：活查可计位 7/10=9、7/17=9（站上 7、9；7/10 少 2 位、逐号待核；早先 10 位 Site B 清单已证实无法复现、不得采用）；逐号清单待明日浏览器轮重抓；2026-11-27 本轮未查（浏览器会话中断），仍为 2026-11-26 数据；下轮优先补查；2026-11-30 8/28 现查：park 级 'No Available Sites'，未点 View more 复核，暂按订满记、待复核；2026-11-30 7 园复核：6/19、7/3 订满（View more 核实）；B 36 号 ADA-only（7/10、8/14、8/21 核实）；7/10 的 A 环由 $43 改为 $37、8/7 的 B 环由 $56 改为 $51（以本次现查价为准）；逐号清单已按本次现查全量更新; 2026-12-01 复查：8/28 View more 核实——园级“No Available Sites”是错的：54 位可订（Loop A 14 位、Loop B 10 位、Loop C 30 位；1 号 $37 无接驳、29 号 $51 全接驳、60 号 $46 水电已核实；Loop A 未展开位按 $37、Loop B 未展开位按 $51 全接驳、Loop C 未展开位按 $46 水电暂记）；8/28 已从订满名单移除并加条目; 2026-12-03 复查（浏览器任务 A）：6/19 非订满（Loop A 1 号，已加条目并从 soldOutWeekends 移除）；7/17 9→11、7/24 2→3、8/7 8→11、8/21 15→14（A 13 已订）、8/28 54→52（B 34、36 已订；A 22、25 与 C 67、69、73、86 号费率修正）；7/10、6/26、8/14 与站上一致；7/3 仍订满；B 36 号 ADA-only 不计; 2026-12-04 复查 (浏览器任务 A)：7/24 3->8 (新增 2、24、32、39、53 号)；8/7 11->10 (55 号已订)、8/28 52->46 (2、29-32、57 号已订)；其余与站上一致；7/3 仍订满；B 36 号 ADA-only 不计 2026-12-05 复查：7/3 订满；其余周末各环有位；9/4 首查 Loop A 1–3、5、20、21、23–27 号（1 号无接驳 $37 已核，24、25 号 $43；36 号 ADA-only 未列），B/C 环无位；9/11、9/18、9/25 搜索显示各环有位、窗口未开，待放号后现查；7/31 A、C 环有位（替补周末、无条目）。 2026-12-06 复查：9/4 与站上一致（A 环 11 位，B 环 36 号 ADA-only 未列）；6/26 本轮环路筛查显示订满，与 12-05“Loop C 有位”及站上条目矛盾（疑为本轮 6/26 单日筛查误差），条目未删、下轮针对性复核 6/26；7/3 订满。 2026-12-07 复查：7/24 Loop A 24 号、Loop B 53 号已订，Loop A 3、5、13、19、21 号退订回补（13、19 号费率按环路样例、未逐号核对）；8/7 Loop B 34 号已订、Loop A 27 号退订回补；8/21 Loop A 10、11 号已订；8/28 Loop B 35 号、Loop C 60、80、82、92 号已订。 2026-12-08 复查：7/24 Loop B 39 号已订；其余周末与站上一致。 2026-12-09 复查：8/7 Loop A 19–24 号退订回补（现 16 位）；其余周末与站上一致。 2026-12-10 复查：6/19 新订满（A 1 号已订，条目已删并记入 soldOutWeekends）；7/10 C 81 号已订（现 8 位）；其余周末与站上一致。 2026-12-11 复查：与站上一致，无变化。 2026-12-12 复查：7/24 Loop B 35 已订（现 9 位）；9/11 首查 56 位（A 17、B 4、C 35）；B 36 号 ADA-only 不计。网页/官方路本轮无新评价；TheDyrt 15。 2026-12-13 复查：6/26 Loop C 92 已订、订满（条目已删、记入 soldOutWeekends）；7/10 Loop C 70、79、85、87 已订（现 A 8、21、26，B 42）；9/11 Loop B 54 已订（现 55 位）；B 36 号 ADA-only 不计。本轮无新评价；TheDyrt 15。 2026-12-14 复查：6/26 Loop C 92 退订回补（条目已加回、移出 soldOutWeekends）；7/10 Loop C 70、79、85、87 回补（现 8 位，抽查补核确认）；7/24 Loop B 32 已订（现 8 位）；8/7 Loop A 27 已订（现 15 位）；8/14 Loop A 19 回补、C 93、94 已订（现 15 位）；9/4 Loop A 27 已订（现 10 位）；9/11 Loop A 4、6、9、10 已订（现 51 位）；B 36 号 ADA-only 不计。本轮无新评价；TheDyrt 15。 2026-12-15 复查：7/24 Loop B 32 退订回补（现 9 位）；8/14 Loop A 2 回补（现 16 位）；B 36 号 ADA-only 不计。本轮无新评价；TheDyrt 15。 2026-12-16 复查：9/4 现 10 位（2 号已订、27 号回补，B 36 号 ADA-only 未列）；9/11 Loop C 81 已订（现 50 位）。本轮无新评价；TheDyrt 15。 2026-12-17 复查：8/14 Loop A 25 号回补（现 17 位）；9/11 现 47 位（B 57、C 77、81、92 已订）；新增 Dec 16 公告：2026-12-22 08:00–约14:30 计划停电、日间区洗手间关闭，详情已更新。本轮无新评价；TheDyrt 15。 2026-12-18 复查：6/19 Loop C 62 号退订回补（条目已加、移出 soldOutWeekends）；8/7 现 13 位（A 20、21、B 28 已订，A 27 回补）；9/11 Loop C 65 号已订（现 46 位）；12-22 计划停电公告维持。本轮无新评价；TheDyrt 15。 2026-12-19 复查：8/21 Loop A 9 已订（现 11 位）；9/4 Loop A 24 已订（现 9 位，1、5 为 ADA-accessible 保留）；9/18 首查 73 位入站；12-22 停电公告维持。本轮无新评价；TheDyrt 15。 2026-12-20 复查：9/18 现 73/72（较首查 74/73 少 1，未给清单、清单暂留待下轮逐号）；9/4 现 10/9 清单与站上一致；其余格不变；Dec 22 停电公告维持。本轮无新评价；TheDyrt 15。 2026-12-21 复查：6/19 Loop C 62 已订、现订满（条目删、记 soldOutWeekends）；9/18 现 71/70 完整清单定版；Dec 22 停电公告维持。本轮无新评价。 2026-12-22 复查：7/10 现 8/7（Loop B 42 已订）；7/24 现 15/15 清单定版（抽查补核确认）；8/14 现 19/18 清单定版；8/21 原始 11/11；9/11 现 44/43（Loop A 23、26、27 已订）；Dec 22 停电今日执行。本轮无新评价。 2026-12-23 复查：仅 9/11 现 47/46（Loop A 23、26、27 回补）；其余格不变；Dec 22 停电条 Ends Dec 23 今日到期。本轮无新评价。 2026-12-24 复查：8/28 现 40（Loop B 40 已订）；9/18 现 66/65（清单暂留）；停电条 Ends Dec 23 仍在列。本轮无新评价。 2026-12-25 复查：7/17 现 10（Loop C 70 已订）；7/31 现 5（替补无条目）；其余格不变；停电条 Ends Dec 23 仍在搜索索引、是否已下线未确认。本轮无新评价。 2026-12-26 复查：8/14 现 18/17 清单双查逐号定版（旧清单作废）；7/31 现 5 不变；其余格不变；停电条已下线（官方页 Dec 25 复核无 alerts）；9/25 库存 85/84 明日首查。本轮无新评价。 2026-12-27 复查：9/25 首查 85/84 入站；7/24 清单更新、8/14 现 16、9/18 现 65/64。本轮无新评价。 2026-12-28 复查（原始/非 ADA）：6/19 0、6/26 1/1、7/3 0、7/10 8/7、7/17 10/10、7/24 15/15、7/31 5/5、8/7 13/13、8/14 16/15、8/21 11/11、8/28 40/40、9/4 9/8、9/11 47/46、9/18 66/65、9/25 84/83。本轮无新评价。 2026-12-28 第二遍：逐号清单已对齐入站（14 格；7/31 无条目、只记计数），more 占位已清。 2026-12-29 复查（原始/非 ADA）：6/19 0、6/26 1、7/3 0、7/10 8/7、7/17 10、7/24 15、7/31 5、8/7 13、8/14 16/15、8/21 11、8/28 47、9/4 9/8、9/11 47/46、9/18 66/65、9/25 84/83。8/28 47/47 抽查已核；清单逐号定版。本轮无新评价。 2026-12-30 复查（原始/非 ADA）：6/19 0、6/26 1、7/3 0、7/10 7/6、7/17 10、7/24 13、7/31 4、8/7 13、8/14 16/15、8/21 11、8/28 47、9/4 9/8、9/11 46/45、9/18 65/64、9/25 84/83。清单逐号定版（B36 号 ADA-only 显式标*）。本轮无新评价。 2026-12-31 复查（原始/非 ADA）：6/19 0、6/26 1、7/3 0、7/10 5/4、7/17 10、7/24 13、7/31 3、8/7 13、8/14 16/15、8/21 10、8/28 47、9/4 9/8、9/11 44/43、9/18 60/59、9/25 80/79。7/10 C85、87，7/31 C61，8/21 B41，9/11 C73、75，9/18 B30、31、32、57、58，9/25 B50、53、C82、90 被订走；清单逐号定版（B36 号 ADA-only 显式标*）。本轮无新评价。 2027-01-01 复查（原始/非 ADA）：6/19 0、6/26 1、7/3 0、7/10 5/4、7/17 10、7/24 13、7/31 3、8/7 11、8/14 15/14、8/21 10、8/28 48、9/4 9/8、9/11 44/43、9/18 60/59、9/25 80/79。8/7 A19、A22，8/14 C77 被订走；8/28 B56 退订回补；清单逐号定版（B36 号 ADA-only 显式标*）。本轮无新评价。 2027-01-02 复查（原始/非 ADA）：6/19 0、6/26 1、7/3 0、7/10 5/4、7/17 10、7/24 11、7/31 3、8/7 11、8/14 14/13、8/21 10、8/28 47、9/4 8/7、9/11 44/43、9/18 58/57、9/25 77/76。7/24 A20、A21，8/14 C70，8/28 B56，9/4 A23，9/18 B35、B38，9/25 B54、B55、B56、C88 被订走、9/25 回补 B50；清单逐号定版（B36 号 ADA-only）。本轮无新评价。",
    soldOutWeekends: ["2027-07-03", "2027-06-19"],
  },
  {
    campId: 41,
    reason: "华盛顿州立公园 9 个月窗口已开，在盯盘范围",
    checkNote: "2026-11-24 复查：与站上大体一致；仅 8/7、8/14 有位；其余 7 个周末 Non-Reservable（按订满处理）；8/7 减 30 号；2026-11-26 复查：8/7 首次有位、活查 2 位（站上仅 6 号 1 位，新增 1 位号数待核）；8/14 活查 1 位（站上 2 号，号数待核）；其余 7 个周末 Non-Reservable（按订满处理）；2026-11-27 复查：6/19、6/26、7/3、7/10、7/24、8/21 的 'No Available Sites' 未点 View more 复核，暂按订满记、待复核；7/17 现查有位 16 号（$43 无接驳），已从订满名单移除并加条目；8/7 新增 30 号（$51 水电）已加；8/14 2 号在位；逐号清单待下轮重抓；2026-11-30 8/28 现查：park 级 'No Available Sites'，未点 View more 复核，暂按订满记、待复核；2026-11-30 View more 复核：6/19、6/26、7/3、7/10、7/24、8/21 六个日期真订满（全园仅 Campground 一区、Non-Reservable），无隐藏位; 2026-12-01 复查：8/28 View more 核实——园级“No Available Sites”是错的：12 位可订（1 号 $37 无接驳已核实；3、4、7、9 号费率未逐位展开、按 $37 暂记；22 号按 $51 水电暂记）；8/28 已从订满名单移除并加条目; 2026-12-03 复查（浏览器任务 A）：7/17 16 号已订，条目已删、记入 soldOutWeekends；8/7、8/14 的 2、6 号实为 $37 无接驳（站上 $46 水电已纠正）；8/28 12→13（4、9 号已订，新增 26、27、35 号；21、22 号实为 $43 无接驳、8 号 $37、23 号 $43）；其余订满周末仍订满；41 凯西堡 / 42 伊贝堡编号已核对无误（上轮提问方把 42 号错标为凯西堡，站内数据本身无错）; 2026-12-04 复查 (浏览器任务 A)：各周末均与站上一致、无变化；6/19、6/26、7/3、7/10、7/17、7/24、8/21 仍订满 2026-12-05 复查：6/19–7/24、8/21 订满；9/4 订满（已记入 soldOutWeekends）；8/28 与站上一致（13 位）；9/11 搜索显示 31 位、9/18、9/25 各 33 位，窗口未开，待放号后现查；7/31 现 15、27、28 号（替补周末、无条目）。 2026-12-06 复查：9/4 仍订满；6/19–7/24、8/21 订满；8/7、8/14、8/28 有位；7/31 有位（替补周末、无条目）。 2026-12-07 复查：8/28 21 号已订；其余周末与站上一致。 2026-12-08 复查：8/28 23 号已订；其余周末与站上一致。 2026-12-09 复查：与站上一致，无变化。 2026-12-10 复查：与站上一致，无变化（ADA-inclusive 口径）。 2026-12-11 复查：8/7 17、35 号退订回补（现 4 位）；8/14 26 号退订回补（现 2 位）；其余周末与站上一致（ADA-inclusive 口径）。 2026-12-12 复查：9/11 首查 12 位（1–6、8、9、11、22、24、27 号）；其余周末与站上一致（ADA-inclusive 口径）。网页/官方路本轮无新评价；TheDyrt 20。 2026-12-13 复查：8/7 17、35 已订，33 号退订回补（现 6、30、33 号）；9/11 24 号已订（现 11 位）。本轮无新评价；TheDyrt 20。 2026-12-14 复查：13 周六全数与站上一致，无变化。本轮无新评价；TheDyrt 20。 2026-12-15 复查：9/11 22 号已订（现 10 位）；其余 12 周六与站上一致。本轮无新评价；TheDyrt 20。 2026-12-16 复查：13 周六与站上全一致。本轮无新评价；TheDyrt 20。 2026-12-17 复查：13 周六与站上全一致。本轮无新评价；TheDyrt 20。 2026-12-18 复查：8/28 8 号已订（现 10 位）；其余与站上一致。本轮无新评价；TheDyrt 20。 2026-12-19 复查：13 周六不变；9/18 首查 14 位入站。本轮无新评价；TheDyrt 20。 2026-12-20 复查：9/18 的 35 已订（现 13 位）；其余格不变。本轮无新评价；TheDyrt 20。 2026-12-21 复查：8/28 现 9/9（27 已订）；其余格不变。本轮无新评价。 2026-12-22 复查：14 格全不变。本轮无新评价。 2026-12-23 复查：8/14 现 1/1（26 已订）；8/28 现 8/8（26 已订）；9/11 现 9/9（27 已订）；其余格不变。本轮无新评价。 2026-12-24 复查：14 格全不变。本轮无新评价。 2026-12-25 复查：8/28 现 7（5 号已订）；9/18 现 11（8、24 已订）；其余格不变。本轮无新评价。 2026-12-26 复查：8/28 现 5（2、6 已订）；其余格不变；9/25 库存 23 明日首查。本轮无新评价。 2026-12-27 复查：9/25 首查 23 位入站；8/28 的 3 号已订。本轮无新评价。 2026-12-28 复查（非 ADA）：6/19 0、6/26 0、7/3 0、7/10 0、7/17 0、7/24 0、7/31 2、8/7 2、8/14 1、8/21 0、8/28 4、9/4 0、9/11 9、9/18 9、9/25 22。本轮无新评价。 2026-12-28 第二遍：逐号清单已对齐入站（14 格；7/31 无条目、只记计数），more 占位已清。 2026-12-29 复查（原始/非 ADA）：6/19 0、6/26 0、7/3 0、7/10 0、7/17 0、7/24 0、7/31 2、8/7 2、8/14 1、8/21 0、8/28 4、9/4 0、9/11 9、9/18 11、9/25 22。清单逐号定版。本轮无新评价。 2026-12-30 复查（原始/非 ADA）：6/19 0、6/26 0、7/3 0、7/10 0、7/17 0、7/24 0、7/31 2、8/7 2、8/14 1、8/21 0、8/28 4、9/4 0、9/11 9、9/18 11、9/25 22。清单逐号定版，与昨日逐格一致。本轮无新评价。 2026-12-31 复查（原始/非 ADA）：6/19 0、6/26 0、7/3 0、7/10 0、7/17 0、7/24 0、7/31 2、8/7 2、8/14 1、8/21 0、8/28 4、9/4 0、9/11 9、9/18 11、9/25 20。9/25 的 1、15 被订走；清单逐号定版。本轮无新评价。 2027-01-01 复查（原始/非 ADA）：6/19 0、6/26 0、7/3 0、7/10 0、7/17 0、7/24 0、7/31 2、8/7 1、8/14 1、8/21 0、8/28 4、9/4 0、9/11 9、9/18 11、9/25 20。8/7 的 30 被订走（剩 6 号）；清单逐号定版。本轮无新评价。 2027-01-02 复查（原始/非 ADA）：6/19 0、6/26 0、7/3 0、7/10 0、7/17 0、7/24 0、7/31 2、8/7 1、8/14 1、8/21 0、8/28 3、9/4 0、9/11 7、9/18 11、9/25 20。8/28 的 7、9/11 的 8、9 被订走；清单逐号定版。本轮无新评价。",
    soldOutWeekends: ["2027-06-19", "2027-06-26", "2027-07-03", "2027-07-10", "2027-07-24", "2027-08-21", "2027-07-17", "2027-09-04"],
  },
  {
    campId: 42,
    reason: "华盛顿州立公园 9 个月窗口已开，在盯盘范围",
    checkNote: "2026-11-24 复查：与站上大体一致；9 个周末均有位；6/26 减 47 号、7/24 减 22 号；2026-11-26 复查：活查可计位 7/17=5、7/24=3（站上 6、2；逐号清单待明日浏览器轮重抓）；2026-11-27 本轮未查（浏览器会话中断），仍为 2026-11-26 数据；下轮优先补查；2026-11-30 8/28 现查：park 级 'No Available Sites'，未点 View more 复核，暂按订满记、待复核；2026-11-30 7 园复核：9 个周末均有位（1–20 位）；7 号 ADA-only（6/26、7/03、7/17、7/24、8/07、8/14、8/21 均核实）；6/19 的 20、27 号不适合带滑出仓的房车/拖车（本车无滑出仓，可订）；逐号清单已按本次现查全量更新; 2026-12-01 复查：8/28 View more 核实——园级“No Available Sites”是错的：35 位可订（3 号详情面板未渲染费率/接驳；未展开位按 $37 无接驳暂记）；8/28 已从订满名单移除并加条目; 2026-12-02 复查：8/28 费率/接驳已按 live 全量修正——3 号实为水电 $51（20/30/50A、ADA Accessible），与 21 号同列；18 号应为 $43（站上原 $37 有误）；7 号已不在可订列表（移除）；9–14 号为 walk-in；34 位总数（站上原 35 位，差 1 位即 7 号）; 2026-12-03 复查（浏览器任务 A）：7/17 4→3（50 号已订）、7/24 1→5、8/7 费率修正（8 号实为 $37）、8/21 20→19（32 号已订）、8/28 34→28（9–14 号为 walk-in、不可网订，已删）；其余周末与站上一致；7 号 ADA-only 不计; 2026-12-04 复查 (浏览器任务 A)：8/7 8->6 (5、50 号已订；8 号费率 $37->$43)、8/28 28->25 (33、35、36 号已订)；其余与站上一致；7 号 ADA-only 不计 2026-12-05 复查：6/19–8/28 每周六主营地均有位；9/4 首查 30 位（3 号水电 $51 已核）；9/11、9/18、9/25 搜索显示主营地有位、窗口未开，待放号后现查；7/31 主营地有位（替补周末、无条目）。 2026-12-06 复查：9/4 30→28 位（3、6 号已订）；6/26 本轮环路筛查显示订满，与 12-05“每周六主营地均有位”及站上条目矛盾（疑为本轮 6/26 单日筛查误差），条目未删、下轮针对性复核 6/26；其余周末有位。 2026-12-07 复查：7/24 42 号已订；8/14 15 号已订；9/4 7 号已订。 2026-12-08 复查：8/7 8、41 号已订；9/4 16、38 号已订；RV LIFE 已定位：Port Angeles 区域列表显示 18 条、9.0。 2026-12-09 复查：8/21 16 号已订（现 18 位）；其余周末与站上一致。 2026-12-10 复查：与站上一致，无变化（ADA-inclusive 口径）。 2026-12-11 复查：7/10 1、3 号退订回补（现 4 位）；7/24 23 号已订（现 3 位）；8/14 37 号已订（现 10 位）；8/21 15、17、19、20 号已订（现 14 位）；8/28 43、47、48 号已订（现 22 位）；9/4 40 号已订（现 24 位）。 2026-12-12 复查：与站上一致，无变化（今日计数含 7 号 ADA-only，剔除后各周末与站上逐号一致）；9/11 首查 33 位（7 号 ADA-only 未列）。网页/官方路本轮无新评价；TheDyrt 16。 2026-12-13 复查：13 周六全数与站上一致，无变化（今日计数含 7 号 ADA-only，剔除后逐号一致；9/11 站口径 33 位）。本轮无新评价；TheDyrt 16。 2026-12-14 复查：6/26 现 50 号 1 位（5、37 已订，7 号 ADA-only 不计）；8/28 现 21 位、逐号清单已更新（原始 22 含 7 号 ADA-only）；替补 7/31 现 11 位（站上无 7/31 块）。本轮无新评价；TheDyrt 16。 2026-12-15 复查：6/19 20 号已订（现 27 号 1 位，7 号 ADA-only 不计）；替补 7/31 现 9 位；其余与站上一致。本轮无新评价；TheDyrt 16。 2026-12-16 复查：7/24 45 号已订（现 5、44 两位）；9/4 28、41 号已订（现 22 位）；9/11 28 号已订（现 32 位）。本轮无新评价；TheDyrt 16。 2026-12-17 复查：9/11 23 号已订（现 31 位）；其余与站上一致。本轮无新评价；TheDyrt 16。 2026-12-18 复查：7/3 现订满（22 号已订、原始 1 为 ADA-only，条目已删、记入 soldOutWeekends）；7/10 5 号已订（现 3 位）；8/28 现 18 位（15、16、18 已订）；6/19 现 27 号 1 位。本轮无新评价；TheDyrt 16。 2026-12-19 复查：13 周六不变；9/18 首查 37 位入站。本轮无新评价；TheDyrt 16。 2026-12-20 复查：6/26 现 5 号（50 已订、5 回补，7 为 ADA-only）；其余 ≤15 格清单与站上一致。本轮无新评价；TheDyrt 16。 2026-12-21 复查：7/31 现 8/8（替补周末无站上块、只记计数）；其余格不变。本轮无新评价。 2026-12-22 复查：仅 8/14 现 9/8（19、20 已订）；其余格不变。本轮无新评价。 2026-12-23 复查：6/19 现仅 ADA-only 7 号、非 ADA 订满（条目删、记 soldOutWeekends）；7/10 现 2/2（47 已订）；其余格不变。本轮无新评价。 2026-12-24 复查：仅 9/18 现 37/36（6 号已订）；6/19 仍仅 ADA-only 订满。本轮无新评价。 2026-12-25 复查：仅 8/28 现 17/16（5、38 已订）；其余格不变。本轮无新评价。 2026-12-26 复查：8/28 现 15/14（44、45 已订）；9/4 现 22/21（46 已订）；9/18 现 36/35（22 已订）；其余格不变；9/25 库存 40/39 明日首查。本轮无新评价。 2026-12-27 复查：9/25 首查 39/38 入站；9/18 清单更新。本轮无新评价。 2026-12-28 复查（非 ADA）：6/19 3、6/26 3、7/3 1、7/10 1、7/17 2、7/24 3、7/31 8、8/7 5、8/14 3、8/21 9、8/28 11、9/4 15、9/11 32、9/18 34、9/25 39。6/19 现 3 位、7/3 现 1 位回补（位号待补，移出 soldOut）。本轮无新评价。 2026-12-28 第二遍：逐号清单已对齐入站（14 格；7/31 无条目、只记计数），6/19、7/3 回补位号已补齐，more 占位已清。 2026-12-29 复查（原始/非 ADA）：6/19 1/0、6/26 2/1、7/3 1/0、7/10 1、7/17 3/2、7/24 2/1、7/31 6、8/7 5/4、8/14 2/1、8/21 13/12、8/28 12/11、9/4 22/21、9/11 32/31、9/18 35/34、9/25 38/37。6/19、7/3 今日订满（仅 ADA 7 号），删格记 soldOut；9/4 22/21 抽查已核。本轮无新评价。 2026-12-30 复查（原始/非 ADA）：6/19 1/0、6/26 2/1、7/3 1/0、7/10 0、7/17 2/1、7/24 1/0、7/31 3、8/7 4/3、8/14 1/0、8/21 12/11、8/28 11/10、9/4 21/20、9/11 31/30、9/18 35/34、9/25 38/37。7/10、7/24、8/14 今日订满（仅 ADA 7 号或无位），删格记 soldOut；6/19、7/3 仍仅 ADA 7 号、无回补。本轮无新评价。 2026-12-31 复查（原始/非 ADA）：6/19 1/0、6/26 1/0、7/3 1/0、7/10 0、7/17 2/1、7/24 1/0、7/31 1、8/7 4/3、8/14 1/0、8/21 12/11、8/28 10/9、9/4 21/20、9/11 31/30、9/18 35/34、9/25 38/37。6/26 的 5 被订走（仅 ADA 7 号，非 ADA 订满记 soldOut）；7/31 的 1、31，8/28 的 21 被订走；清单逐号定版。本轮无新评价。 2027-01-01 复查（原始/非 ADA）：6/19 1/0、6/26 1/0、7/3 1/0、7/10 0、7/17 2/1、7/24 1/0、7/31 1、8/7 4/3、8/14 1/0、8/21 11/10、8/28 10/9、9/4 21/20、9/11 30/29、9/18 35/34、9/25 38/37。8/21 的 5、9/11 的 39 被订走；清单逐号定版。本轮无新评价。 2027-01-02 复查（原始/非 ADA）：6/19 1/0、6/26 1/0、7/3 1/0、7/10 0、7/17 2/1、7/24 1/0、7/31 1、8/7 3/2、8/14 1/0、8/21 10/9、8/28 10/9、9/4 21/20、9/11 27/26、9/18 33/32、9/25 37/36。8/7 的 37、8/21 的 43、9/11 的 22、25、27，9/18 的 24、26，9/25 的 1 被订走；无回补；清单逐号定版。本轮无新评价。",
    soldOutWeekends: ["2027-06-19", "2027-07-03", "2027-07-10", "2027-07-24", "2027-08-14", "2027-06-26"],
  },
  {
    campId: 43,
    reason: "华盛顿州立公园 9 个月窗口已开，在盯盘范围",
    checkNote: "2026-11-25 复查：8/21 新增 50、52–60、65、70 号（53 号已核实：全接驳 20/30A、$46、非 ADA、pull-thru、76 英尺垫；52–60 环与 70 号接驳/费用按站上历史口径恢复）；2026-11-25 新增位未逐号核对接驳/ADA；拉腊比 2026 年 10 月重编过号（53 号原为 T2）；6/19 仅园级有位、未逐号核对；53–62 号环此前多周末被订走；82–85 号按 W 系列模式视为 walk-in、不计；2026-11-26 复查：活查可计位 6/19=52、6/26=47、7/3=51、7/10=14、7/17=47、7/24=45、8/7=56、8/14=58、8/21=58（站上 42、35、40、15、45、37、47、48、61）；8/21 全接驳位已核实：54、56、57、59、60 号 $46（20/30A pull-thru），55、58 号 $46（20/30/50A pull-thru），70 号 $51（20/30A back-in Premium），53 号 $46（20/30A、非 ADA、pull-thru、76 英尺垫）；8/21 排除位 50、65 号 ADA-only 已删，另有 1 位被排除、身份待核；逐号清单待明日浏览器轮重抓；2026-11-30 8/28 现查：park 级 'No Available Sites'，未点 View more 复核，暂按订满记、待复核；尽管 2026-09-15 至 2027-06-15 换水管关闭后已重开; 2026-12-01 复查：10 个周末逐号全量更新（见各周末条目）；8/28 View more 核实——园级“No Available Sites”是错的：62 位 live 列出，计入 53 位（79–85 号步行位按既有口径不计；50、65 号 11-26 曾判定 ADA-only，本轮 live 仍列出、ADA 属性待下轮逐号核实）；43 号费率冲突：本站 $37、12-01 抽查显示 $31 Economy，待下轮按位核实；8/28 已从订满名单移除并加条目; 2026-12-02 复查：43 号 8/28 已核实 $31 Economy（本站原 $37 有误；其余周末 43 号费率待逐周末核实）；50、65 号逐号核实均为 ADA-only（50 号 $31 Economy 无接驳、65 号 $51 Basic 全接驳 20/30A、原 T14），一般露营者不可订，11-26 排除正确；8/28 live 60 位、计入 53 位不变（79–85 步行位不计）; 2026-12-03 复查（浏览器任务 A，全量重抓）：52–62、65–77 号为 2026-10 重编号的原 T 位（此前站上无此号段）；1–16 号各周末均未出现（已订/不可订）；7/10 真订满（15 位全无），条目已删、记入 soldOutWeekends；30–33 号费率 $37→$43 已修正；6/19 43→21、6/26 35→17、7/3 39→18、7/17 43→18、7/24 37→20、8/7 46→23、8/14 48→23、8/21 49→27、8/28 53→30；50、65 号 ADA-only 不计；18 号详情仅列帐篷/Van-Camper、RV 搜索仍出现，按搜索口径计入; 2026-12-04 复查 (浏览器任务 A)：7/3 18->17 (34 号已订)、8/21 27->26 (72 号已订)；其余与站上一致；7/10 仍订满；50、65 号 ADA-only 不计 2026-12-05 复查：7/10 订满；其余周末有位；9/4 首查 29 位（18 号无接驳 $37 已核）；9/11 搜索显示有位、窗口未开，待放号后现查；9/18、9/25 季外先到先得、不可网订；7/31 有位（替补周末、无条目）。 2026-12-06 复查：9/4 与站上一致（29 位）；T1–T26、W2–W8 在 RV/Trailer ≤20 英尺搜索中无一出现为可订，仅 Main Campground 纯数字位可订，原因是 2026-10 重编号（52–62、65–77 号为原 T 位，65 号即原 T14），园页仍列 T14 是旧号残留；6/26 本轮环路筛查显示订满，与 12-05“Main Campground 每周六有位”及站上条目矛盾（疑为本轮 6/26 单日筛查误差），条目未删、下轮针对性复核 6/26；7/10 订满；9/11 搜索有位仅为投影（窗口 12-11 开）。 2026-12-07 复查：7/3 35 号已订；8/14 30、64 号已订；9/4 31、62、65 号已订。 2026-12-08 复查：7/3 18 号已订；8/28 52、66 号已订；仍无 T/W 位任何周末出现。 2026-12-09 复查：与站上一致，无变化；仍无 T/W 位任何周末出现。 2026-12-10 复查：9/4 74 号已订（现 25 位）；其余周末与站上一致；仍无 T/W 位任何周末出现。 2026-12-11 复查：7/24 74、76 号已订（现 18 位）；其余周末与站上一致；仍无 T/W 位任何周末出现。 2026-12-12 复查：7/3 25 号已订（现 14 位）；7/17 30 号已订（现 17 位）；9/11 首查 34 位（未逐号列、下轮补枚举）；50、65 号 ADA-only 不计，仍无 T/W 位出现。网页/官方路本轮无新评价；TheDyrt 43。 2026-12-13 复查：6/26 64 号已订（现 16 位）；9/11 现 34 位、逐号清单已补齐（无接驳 25、全接驳 53–61）；50、65 号 ADA-only 不计，仍无 T/W 位出现。本轮无新评价；TheDyrt 43。 2026-12-14 复查：7/17 72、73 已订（现 15 位）；7/24 54 号已订（现 17 位）；8/21 49、74 已订（现 24 位）；50、65 号 ADA-only 不计，仍无 T/W 位出现。本轮无新评价；TheDyrt 43。 2026-12-15 复查：7/3 49 号已订（现 13 位）；8/21 55、73 已订、49 回补（现 23 位）；8/28 70 号已订（现 27 位）；9/4 70 号已订（现 24 位，抽查补核清单为准）；50、65 号 ADA-only 不计。本轮无新评价；TheDyrt 43。 2026-12-16 复查：7/24 53 号已订（现 16 位）；8/28 25 号已订（现 26 位）；50、65 号 ADA-only 不计。本轮无新评价；TheDyrt 43。 2026-12-17 复查：8/28 60、61 号已订（现 24 位）；新见 Dec 15 公告 Cleator Road Dec 15–17、21–23 修路关闭，详情已更新；全园关闭至 2027-06-15 维持。本轮无新评价；TheDyrt 43。 2026-12-18 复查：6/19 68 号已订（现 20 位）；6/26 34 号回补（现 17 位）；7/3 现 9 位（57、59、60、61 已订）；7/24 77 号已订（现 15 位）；8/21 现 21 位（53、76 已订）；新增 Dec 17 公告：2026-12-31 越野跑步道拥堵，详情已更新；Cleator Road 与全园关闭维持。本轮无新评价；TheDyrt 43。 2026-12-19 复查：7/24、8/7 仅 ADA-only 65 号出入、非 ADA 位不变；9/18 页面显示 36 位 Available 但在可订季外、待结算页验证（已入站并标注）；Dec 31 越野跑、Cleator Road、全园关闭维持。本轮无新评价；TheDyrt 43。 2026-12-20 复查：7/24 现 15/14（22 已订，清单已改）；8/7 的 65 不可订（现 23/23）；9/18 页面 37/36、季外待结算验证仍未验；Dec 31 越野跑、Cleator Road、全园关闭维持。本轮无新评价；TheDyrt 43。 2026-12-21 复查：8/14 现 21/20（62、76 已订、67 回补，清单已改）；9/4 现 22/21（20、72、73、76、77 已订、69、71 回补，清单已改）；9/18 页面 37/36、季外待结算验证仍未验；Cleator Road 12-21 进第二段关闭期。本轮无新评价。 2026-12-22 复查：6/19 现 20/19（20 已订）；7/3 现 9/9；7/17 现 15/14、7/24 现 14/13（67 已订）、8/14 现 20/19（20、67 已订、76 回补）、8/21 现 20/19、9/4 现 22/21（69、71 已订、73、76 回补）清单已改；9/18 季外待结算验证未验；Cleator Road Dec 21–23 关闭进行中。本轮无新评价。 2026-12-23 复查：14 格全不变；Cleator Road Dec 21–23 今日最后一天、Dec 31 越野跑条维持。本轮无新评价。 2026-12-24 复查：仅 9/18 现 36/35（73 已订）；Cleator Road 文案更新（Dec 23 冰雪关闭 + Dec 28–30 施工，Ends 仍 Dec 24），详情已更新。本轮无新评价。 2026-12-25 复查：仅 8/7 现 22（77 已订，抽查补核定版，初报清单作废）；其余格不变；Cleator Road 条 Ends Dec 24，Dec 28–30 施工本轮未复现、未确认。本轮无新评价。 2026-12-26 复查：14 格全不变；Cleator 条确认 Dec 28–30 全关施工（Posted Dec 15/Ends Dec 24 现行版）；9/25 库存 36/35、页面提示 Dec 26 23:00（北京时间）起可订，季外口径明日首查再验。本轮无新评价。 2026-12-27 复查：9/25 首查 36/35 入站；8/7 现 20 位；8–42 与 49–77 号位全年可订。本轮无新评价。 2026-12-28 复查（原始/非 ADA）：6/19 19/19、6/26 18/17、7/3 9/9、7/10 0、7/17 15/14、7/24 14/13、7/31 10/10、8/7 20/20、8/14 20/19、8/21 20/19、8/28 25/24、9/4 21/20、9/11 35/34、9/18 36/35、9/25 36/35。本轮无新评价。 2026-12-28 第二遍：逐号清单已对齐入站（14 格；7/31 无条目、只记计数），more 占位已清。 2026-12-29 复查（原始/非 ADA）：6/19 20/19、6/26 17/16、7/3 8、7/10 0、7/17 15/14、7/24 14/13、7/31 9/8、8/7 20、8/14 20/19、8/21 19/18、8/28 25/24、9/4 21/20、9/11 35/34、9/18 36/35、9/25 36/35。9/18、9/25 季外系统显示 Available；清单逐号定版。本轮无新评价。 2026-12-30 复查（原始/非 ADA）：6/19 20/19、6/26 17/16、7/3 8、7/10 0、7/17 15/14、7/24 14/13、7/31 9/8、8/7 19、8/14 20/19、8/21 19/18、8/28 26/25、9/4 21/20、9/11 35/34、9/18 36/35、9/25 36/35。9/18、9/25 季外系统显示 Available；清单逐号定版。本轮无新评价。 2026-12-31 复查（原始/非 ADA）：6/19 20/19、6/26 17/16、7/3 8、7/10 0、7/17 14/13、7/24 14/13、7/31 8/7、8/7 19、8/14 20/19、8/21 19/18、8/28 26/25、9/4 20/19、9/11 35/34、9/18 36/35、9/25 36/35。7/17 的 22、7/31 的 52、9/4 的 73 被订走；9/18、9/25 季外系统显示 Available；清单逐号定版。Cleator Dec28–30 官方仍未确认。本轮无新评价。 2027-01-01 复查（原始/非 ADA）：6/19 20/19、6/26 17/16、7/3 8、7/10 0、7/17 14/13、7/24 14/13、7/31 8/7、8/7 19、8/14 20/19、8/21 19/18、8/28 25/24、9/4 20/19、9/11 35/34、9/18 35/34、9/25 36/35。8/28 的 31、9/18 的 71 被订走；9/18、9/25 季外系统显示 Available；清单逐号定版。Cleator Dec28–30 官方仍未确认。本轮无新评价。 2027-01-02 复查（原始/非 ADA）：6/19 20/19、6/26 16/15、7/3 8、7/10 0、7/17 14/13、7/24 14/13、7/31 8/7、8/7 18、8/14 19/18、8/21 18/17、8/28 24/23、9/4 20/19、9/11 35/34、9/18 34/33、9/25 36/35。6/26 的 24、8/7 的 49、8/14 的 59、8/21 的 18、8/28 的 30、9/18 的 69 被订走；7/10 仍 0；9/18、9/25 季外系统显示 Available；清单逐号定版。Cleator 官方仍未确认。本轮无新评价。",
    soldOutWeekends: ["2027-07-10"],
  },
  {
    campId: 3,
    reason: "Tacoma Power 9 个月窗口已开，在盯盘范围",
    checkNote: "2026-11-24 复查：9 个周末均有位；2026-11-24 修正：11-23 基线 Elk Plain/Rocky Point 列表含不合卡车口径的位，今日按可计口径重核（ADA Only: No 且非 walk-in 且接受 Van/Camper 或 RV）；新增可计位 East 2、16 号、West 76 号、Rocky 414 号、Elk 318、321 号（318/321 为 ADA Accessible 但非 ADA Only，可计）；Elk Plain 7/17 订满（317 号地图直验不可订）；7/3 东营地 34 号仍在（退订位，水电 $51）；未解决：Main West 69 号为基线位、未逐号核实；旺季全接驳 $56、水电 $51，另收 $8 网上订位费；2026-11-26 复查：活查可计位 6/19=73、6/26=75、7/3=44、7/10=61、7/17=41、7/24=59、8/7=56、8/14=49、8/21=71（站上 34、37、16、30、19、24、22、19、32；活查数大幅高于站上数，新增位逐号清单待明日浏览器轮重抓）；East 34 号已证实 ADA-only、不计（已从 7/3 条目删除）；Rocky Point 402、403 号 ADA-only（站上本无）；Elk Plain 318、321 号 ADA-accessible 非 ADA-only、可计；2026-11-27 复查：9 个周六均已活查；逐号清单因会话压缩丢失未落盘，下轮重抓后更新条目；2026-11-30 8/28 现查：78 位可订（东营地 26、西营地 16、Elk Plain 20、Rocky Point 16），Rocky Point 401 号已测到复核页; 2026-12-03 复查（浏览器任务 A）：6/19、7/3、7/17 均非订满（57/32/26 位非 ADA，逐号清单已按 live 全量更新；本站 3 号历来无 soldOutWeekends 字段、无订满周末）；6/26、7/10、7/24、8/7、8/14、8/21、8/28 本轮未复核、条目暂留；Tacoma Power 无 20 英尺选项，本轮按 Trailer/RV 32 英尺搜；East 34、Rocky Point 402、403 号 ADA-only 不计；Elk Plain 318、321 号 ADA-accessible 非 ADA-only、可计; 2026-12-04 复查 (浏览器任务 A)：6/26、7/10、7/24、8/7、8/14、8/21 全量更新 (37->59、30->48、24->42、22->42、19->36、32->56；此前为 11-30 旧数)；8/28 78->80 (318、321 号 ADA-accessible 可计位已加回)；6/19、7/3、7/17 与站上一致；East 34、Rocky Point 402、403 号 ADA-only 不计；414、76 号等旧数已订、无位；Tacoma Power 无 20 英尺选项，本轮按 Trailer/RV 32 英尺搜 2026-12-05 复查：6/19–9/11 每周六四区均有位（6/19、7/3、7/17 本就无订满标记，站上一直有条目；12-03 已证非订满）；9/4 首查 77 位（Main East 23、Main West 14、Elk Plain 22、Rocky Point 18；Osprey 无位）；9/18、9/25 季外先到先得、不可网订；7/31 四区均有位（替补周末、无条目）。 2026-12-06 复查：6/19–9/11 每周六四区均有位；9/4 77→76 位（Main West 47 号已订）；9/18、9/25 订满（季外先到先得，9/15 季止）。 2026-12-07 复查：9/4 76–73 位（34、402、403 号已订；Elk Plain 318、321 号 ADA-accessible、现查系统未列出、按 12-03/12-04 核实保留）；7/3 411 号已订；8/21 411、424 号已订；其余周末与站上一致。 2026-12-08 复查：6/19 East 40 号已订；6/26 East 28 号已订；7/10 East 23 号已订；8/14 East 1 号退订回补；8/21 East 7 号已订；8/28 Rocky Point 409 号已订（站上残留行已归位，现查为 77 位）；Elk Plain 318、321 号为环内唯二 ADA-accessible 位（选 ADA “是”只显示这两位），非 ADA 口径排除正确；318 号 7/10、7/17 未出现、321 号仅 7/17 未出现。 2026-12-09 复查：6/19 East 19、West 49 号已订；其余周末与站上一致；Elk Plain 318、321 号为环内唯二 ADA-accessible 位（非 ADA 口径排除正确）；8/14 Main Campground West 非 ADA 位为 0（园级列表“Available”指 ADA 位，以过滤后区域列表为准）。 2026-12-10 复查：9/4 West 45 号已订（现 70 位）；其余周末与站上一致；Elk Plain 318、321 号为环内唯二 ADA-accessible 位（非 ADA 口径排除正确，站上保留）。 2026-12-11 复查：与站上一致，无变化；Elk Plain 318、321 号为环内唯二 ADA-accessible 位（非 ADA 口径排除正确，站上保留）。 2026-12-12 复查：9/11 首查 83 位（Main East 31、Main West 16、Elk Plain 20、Rocky Point 16；结算页已验证，Rocky Point 401 待确认项在 Tacoma 购物车、会自行失效）；7/3 Elk Plain 319 已订（现 28 位，318、321 ADA-accessible 保留）；其余周末与站上一致。网页/官方路本轮无新评价；TheDyrt 37。 2026-12-13 复查：13 周六全数与站上一致，无变化（52、56、28、46、26、40、62、40、35、51、77、70、83）。本轮无新评价；TheDyrt 37。 2026-12-14 复查：8/14 East 1 号已订（现口径 34 位）；9/4 East 5、7、9 已订（现口径 67 位，抽查补核确认）；其余周末与站上一致。本轮无新评价；TheDyrt 37。 2026-12-15 复查：7/3 Elk Plain 307、318 已订（现口径 27 位）；8/28 West 75 已订（现口径 76 位）；其余周末与站上一致。本轮无新评价；TheDyrt 37。 2026-12-16 复查：7/24 East 13、14 已订（现口径 38 位）；其余周末与站上一致。本轮无新评价；TheDyrt 37。 2026-12-17 复查：13 周六计数与站上全一致（ADA-only 位 34、402、403）。本轮无新评价；TheDyrt 37。 2026-12-18 复查：13 周六计数与站上全一致。本轮无新评价；TheDyrt 37。 2026-12-19 复查：7/24 现 42/39/37（少 1 位、哪号已订未逐号定位，清单暂留待下轮定版）；其余 12 格不变；9/18 季外先到先得。本轮无新评价；TheDyrt 37。 2026-12-20 复查：7/24 逐号定版 42/37（东营地多 34、Rocky Point 多 402、403，Elk Plain 320 已订，清单已改）；其余 10 格计数不变。本轮无新评价；TheDyrt 37；今日起 Dec 20–Jan 1 年度关闭（既有口径）。 2026-12-21 复查：11 格全不变。本轮无新评价；Dec 20–Jan 1 年度关闭期中。 2026-12-22 复查：仅 6/26 现 60/55（East 9 已订）；其余 10 格不变。本轮无新评价。 2026-12-23 复查：仅 6/19 现 55/50（East 3、Elk 325、Rocky 417 已订）；其余 10 格不变。本轮无新评价。 2026-12-24 复查：仅 7/31 现 57/52（−10，替补周末无条目、只记本句）；其余 10 格不变；年度关闭期中。本轮无新评价。 2026-12-25 复查：11 格全不变。本轮无新评价。 2026-12-26 复查：10 格清单与站上一致（ADA East 34、Elk 318/321、Rocky 402/403 口径核清）。本轮无新评价。 2026-12-27 复查：7/10 现 48/44、7/17 现 26/23、8/7 现 44/39，其余不变。本轮无新评价。 2026-12-28 复查（原始/非 ADA）：6/19 55/52、6/26 60/57、7/3 31/28、7/10 47/44、7/17 26/23、7/24 42/39、7/31 56/53、8/7 45/42、8/14 40/37、8/21 57/54、8/28 82/79。本轮无新评价。 2026-12-28 第二遍：逐号清单已对齐入站（6/19–8/28 共 10 格；7/31 无条目、只记计数），more 占位已清。 2026-12-29 复查（原始/非 ADA）：6/19 55/52、6/26 60/57、7/3 31/28、7/10 46/43、7/17 26/23、7/24 42/39、7/31 55/52、8/7 44/41、8/14 39/36、8/21 55/52、8/28 81/78。清单逐号定版。本轮无新评价。 2026-12-30 复查（原始/非 ADA）：6/19 55/52、6/26 60/57、7/3 29/26、7/10 46/43、7/17 26/23、7/24 42/39、7/31 55/52、8/7 44/41、8/14 39/36、8/21 55/52、8/28 81/78。清单逐号定版。本轮无新评价。 2026-12-31 复查（原始/非 ADA）：6/19 54/51、6/26 60/57、7/3 29/26、7/10 46/43、7/17 26/23、7/24 42/39、7/31 55/52、8/7 40/37、8/14 39/36、8/21 55/52、8/28 81/78。6/19 Elk313，8/7 E21、E22、Elk319、320 被订走，其余逐格一致；清单逐号定版。本轮无新评价。 2027-01-01 复查（原始/非 ADA）：6/19 53/50、6/26 60/57、7/3 29/26、7/10 44/41、7/17 26/23、7/24 42/39、7/31 51/48、8/7 40/37、8/14 39/36、8/21 54/51、8/28 81/78。6/19 W75，7/10 W72、W74，7/31 W72、W75、W77、W78，8/21 W52 被订走，其余逐格一致；清单逐号定版。本轮无新评价。 2027-01-02 复查（原始/非 ADA）：6/19 53/50、6/26 58/55、7/3 29/26、7/10 43/40、7/17 25/22、7/24 42/39、7/31 51/48、8/7 40/37、8/14 39/36、8/21 54/51、8/28 81/78。6/26 E24、E26，7/10 E7，7/17 R424 不再可订，其余 8 个周六计数与逐号清单与昨日完全一致；无新增可订位；清单逐号定版。本轮无新评价。",
  },
  {
    campId: 12,
    reason: "KOA 年度放号已开，在盯盘范围",
    checkNote: "2026-11-21 首查：9 个周末均有全接驳 RV 位（10–14 类可选，$96 起；7/3 仅剩 2 类）；KOA 按类型分位，具体营位号须 +$30 选位；KOA Rewards 结账 9 折另计；2026-11-23 复查：7 个周末与站上完全一致；2026-11-26 复查：各周末可选类型 6/19=12、6/26=14、7/3=2、7/10=11、7/17=13、7/24=14、8/7=11、8/14=12、8/21=10（与站上一致，仅 6/19 少 1 类、待核哪类）；7/3 仅剩 Back In 30A $99 与 Back In 50/30A 铺装 $103（仅剩1席），与站上一致；2026-11-30 复查：各周末可选类型 6/19=12、6/26=14、7/3=2、7/10=11、7/17=13、7/24=14、8/7=11、8/14=12、8/21=10、8/28=16（与站上一致，仅 6/19 少 1 类、待核哪类——与 11-26 同一未定位项）；最低价 $96（7/3 为 $99）；8/28 仅 Pull Thru 30A KOA Patio Deluxe Paw Pen 不可订; 2026-12-02 复查：8/28=15 类、RV 位共 137 个（逐位号已补进条目）；11-30 记的 16 类作废；两类 Paw Pen 30A 不可订；搜索口径 RV、2 成人/1 儿童、20 英尺 pickup camper; 2026-12-03 复查：各周末类型数 6/19=12、6/26=14、7/3=1、7/10=11、7/17=13、7/24=14、7/31=13（替补周末、无条目）、8/7=11、8/14=12、8/21=10、8/28=15，均与站上一致；6/19 高级位仅剩 2 席（站上 3 席已改）、8/14 两处空 pad 已补（Pull Thru 铺装仅剩 3 席、高级位仅剩 2 席）；8/28 的 137 位总数本轮页面上无法再推导（仅显示类型与 Only X left 标记，Select My Site 对话框空白），暂留 12-02 数、下轮再核；搜索口径 RV、2 成人/1 儿童、20 英尺 pickup camper; 2026-12-04 复查：各周末类型数与 12-03 一致，无变化；8/28 的 137 位总数已重新推导确认 (Select My Site 各类型下拉求和；含义为当晚可订独立 RV 位数，非总库存)；9/4 (非计划) 12 类; 2026-12-05 复查：各周末类型数与 12-03/12-04 一致，无变化 (6/19=12、6/26=14、7/3=1、7/10=11、7/17=13、7/24=14、7/31=13、8/7=11、8/14=12、8/21=10、8/28=15)；6/26 Pull Thru 50/30A 300区低余量标记消失 (站上仅剩1席已删)；8/7 Back In 30A 铺装 $103、8/14 Back In 50/30A 高级 $136 与站上一致 2026-12-06 复查：6/19–8/28 类型数与站上一致无变化（7/3 仍最紧，仅 1/17 种）；9/4=12（与 12-04 一致）、新增 9/11=16、9/18=16、9/25=16（9/18、9/25 淡季价 $91–$156）；9/4–9/25 无 BOOKING_WEEKENDS 块，只记本句。 2026-12-07 复查：类型数 6/19=12、6/26=14、7/3=1（仅 Back In 50/30 Amps Full Hookups，$103，仅剩 1 位）、7/10=11、7/17=13、7/24=14、7/31=13、8/7=11、8/14=12、8/21=10、8/28=15、9/4=12、9/11=16、9/18=16、9/25=16（/17 种）；5 个已建基线周六无变化。 2026-12-08 复查：类型数与 12-07 全部一致（无变化：6/19=12、6/26=14、7/3=1、7/10=11、7/17=13、7/24=14、7/31=13、8/7=11、8/14=12、8/21=10、8/28=15、9/4=12、9/11=16、9/18=16、9/25=16）；12-06 Google 短评作者现补为 Martin Monsey。 2026-12-09 复查：类型数与 12-08 全部一致（无变化：6/19=12、6/26=14、7/3=1、7/10=11、7/17=13、7/24=14、7/31=13、8/7=11、8/14=12、8/21=10、8/28=15、9/4=12、9/11=16、9/18=16、9/25=16）；12-06 Google 短评作者现补为 Martin Monsey。 2026-12-10 复查：类型数与 12-08 全部一致（无变化）；新评价已加入详情（Dec 9 韩文 Google 评价，作者未显示）。 2026-12-11 复查：15 个周六类型数与 12-08 全部一致（无变化）；新评价已加入详情（Dec 7 ×3，作者未显示）。 2026-12-12 复查：15 周六类型数仅 6/26 14→13（哪类消失未逐类核对，条目暂留、下轮逐类核对）；7/3 仍仅 1 类（Back In 50/30A 400 环 $103、仅剩 1 席）；9/18、9/25 淡季价（Patio Deluxe $126 等）；官站新评价 Dec 8, 2026 ×2 已加入详情；Google 区最新仍 Dec 09 韩文评价。 2026-12-13 复查：6/26 逐类核对完成：13 类与昨日一致，消失的是 Back In 50/30A（400环）$103（条目已删），其余 13 类价格已按今日更新（$96–165，Pull Thru 50/30A $105 仅剩 1 席）；其余周六类型数与站上核对一致（6/19 12、7/3 1 类 $103 仅剩 1 席、7/10 11、7/17 13、7/24 14、7/31 13、8/7 11、8/14 12、8/21 10、8/28 15、9/4 12、9/11 16、9/18 16、9/25 16）；官站最新仍 Dec 8, 2026 两条，Google 区最新仍 Dec 09 韩文评价。本轮无新评价。 2026-12-14 复查：6/26 仍 13 类：Back In 50/30A（400环）$103 仅剩 1 席回补、Pull Thru 50/30A（300区）消失，价格更新为 $96–174（多类涨价、仅剩席数已标注）；其余周六类型数与站上一致（7/3 仍 1 类 $103 仅剩 1 席）；新评价 1 条官站 Dec 10, 2026 已加入详情，Google 区最新仍 Dec 09 韩文评价。 2026-12-15 复查：15 周六类型数与站上一致（6/26 逐类明细与昨日逐项一致，7/3 仍 1 类 $103 仅剩 1 席）；官站最新评价仍 Dec 10、Google 区最新 Dec 09 韩文，本轮无新评价。 2026-12-16 复查：15 周六类型数与价格区间与站上全一致（7/3 仍 1 类 $103 仅剩 1 席）；官站最新评价仍 Dec 10、Google 区最新 Dec 09 韩文，本轮无新评价。 2026-12-17 复查：15 周六类型数与价格区间与站上全一致（7/3 仍 1 类 $103 仅剩 1 席）；官站最新评价仍 Dec 10、Google 区最新 Dec 09 韩文，本轮无新评价。 2026-12-18 复查：15 周六类型数与价格区间全一致（7/3 仍 1 类 $103 仅剩 1 席）；官站 Dec 14 两条评价新浮现（1 条有正文、1 条仅日期，迟发布口径已入详情）；Google 区最新仍 Dec 09。 2026-12-19 复查：15 周六不变（7/3 仍 1 类 $103 仅剩 1 席）；新评价 1 条：小红书旅居汽车贸易 2026-12-18 Astoria KOA 雨天拖挂攻略帖，详情已更新；官站最新仍 Dec 14、Google 区仍 Dec 09。 2026-12-20 复查：15 周六类型数：6/19 12、6/26 13、7/3 1（$103 仅剩 1 席不变）、7/10 11、7/17 13、7/24 14、7/31 13、8/7 11、8/14 11（站上 12 类、哪类消失未逐类核对，条目暂留待下轮逐类）、8/21 10、8/28 15、9/4 12、9/11 16、9/18 16、9/25 16，其余与站上核对一致；新评价 2 条已加入详情（官站 Dec 16 看麋鹿短评、Google 区 Dec 17 获奖+万圣节好评）。 2026-12-21 复查：15 周六类型数全不变（7/3 仍 1 类 $103 仅剩 1 席）；8/14 逐类定版 11 类，消失的是 Back In 50/30A（400环）$103（行已删），Pull Thru 30A 铺装 $104→$107、Back In 30A 高级仅剩 2→1 席。本轮无新评价（官站最新仍 Dec 16、Google 区仍 Dec 17）。 2026-12-22 复查：15 周六类型数全不变（7/3 仍 1 类 $103 仅剩 1 席）；新评价 1 条（官站 Dec 18）已加入详情。 2026-12-23 复查：15 周六类型数全不变（7/3 仍 1 类 $103 仅剩 1 席）；新评价 2 条（官站 Dec 19×2，一条无正文、一条停电夜 propane）已加入详情。 2026-12-24 复查：15 周六类型数仅 6/26 现 12（−1，哪类消失未逐类核对，条目暂留）；7/3 仍 1 类 $103 仅剩 1 席；官站最新仍 Dec 19×2、Google 区 Dec 17。本轮无新评价。 2026-12-25 复查：15 周六类型数全不变；7/3 仍 1 类 $103 仅剩 1 席；6/26 今日 12 类逐类清单已核（消失类仍待与昨日 13 类比对）；官站最新仍 Dec 19×2、Google 区 Dec 17。本轮无新评价。 2026-12-26 复查：15 周六类型数全不变；7/3 仍 1 类 $103 仅剩 1 席；6/26 12 类清单已核；官站最新 Dec 22×2（基线补记）。本轮无新评价。 2026-12-27 复查：15 周六类型数全不变，7/3 仍 1 类仅剩 1 席。本轮无新评价。 2026-12-28 复查：15 周六类型数 6/19 12、6/26 12、7/3 1、7/10 11、7/17 13、7/24 14、7/31 13、8/7 11、8/14 11、8/21 10、8/28 15、9/4 12、9/11 16、9/18 16、9/25 16 不变，7/3 仍 1 类仅剩 1 席 $103。本轮无新评价。 2026-12-29 复查：15 周六类型数 6/19 12、6/26 12、7/3 1、7/10 11、7/17 13、7/24 14、7/31 13、8/7 11、8/14 11、8/21 10、8/28 15、9/4 12、9/11 16、9/18 16、9/25 16 不变，7/3 仍 1 类仅剩 1 席 $103。本轮无新评价（官站最新 Dec 23）。 2026-12-30 复查：15 周六类型数 6/19 12、6/26 12、7/3 1、7/10 11、7/17 13、7/24 14、7/31 13、8/7 11、8/14 9、8/21 10、8/28 15、9/4 12、9/11 16、9/18 16、9/25 16（仅 8/14 由 11 类降至 9 类、余不变），7/3 仍 1 类仅剩 1 席 $103。本轮无新评价（官站最新 Dec 23）。 2026-12-31 复查：15 周六类型数 6/19 12、6/26 12、7/3 1、7/10 11、7/17 13、7/24 14、7/31 13、8/7 11、8/14 9、8/21 10、8/28 15、9/4 12、9/11 16、9/18 16、9/25 16（与昨日完全一致），7/3 仍 1 类仅剩 1 席 $103。本轮无新评价（官站最新 Dec 27）。 2027-01-01 复查：15 周六类型数 6/19 12、6/26 12、7/3 1、7/10 11、7/17 13、7/24 14、7/31 13、8/7 11、8/14 9、8/21 10、8/28 15、9/4 12、9/11 16、9/18 16、9/25 16（与昨日完全一致），7/3 仍 1 类仅剩 1 席 $103。本轮无新评价（官站页首今日 403 未直验，检索最新 Dec 23）。 2027-01-02 复查：15 周六类型数 6/19 12、6/26 12、7/3 1、7/10 11、7/17 13、7/24 14、7/31 13、8/7 11、8/14 9、8/21 10、8/28 15、9/4 12、9/11 16、9/18 16、9/25 16（与昨日完全一致），7/3 仍 1 类仅剩 1 席 $103。本轮无新评价（官站 403 未直验，搜索现抓最新 12/23/2026）。",
  },
  {
    campId: 26,
    reason: "该周末订满，盯退订",
    checkNote: "2026-11-24 复查：与站上大体一致；7/3 订满；其余周末有位（1–60 环 7/3 外均有位；Left Beach 6/26、7/10、7/24、8/7、8/21 有位，6/19 仅 Main 环有位；Right Beach 9 周均无位）；8/21 Main 30 号为新退订位、Left Beach 96 号新增；2026-11-24 新增位未逐号核对接驳/ADA：Main 30、Left Beach 96 号；2026-11-26 复查：活查可计位 8/14=2、8/21=6（站上 4、11；逐号清单待明日浏览器轮重抓）；2026-11-27 本轮未查（浏览器会话中断），仍为 2026-11-26 数据；下轮优先补查；2026-11-30 8/28 现查：park 级 'No Available Sites'（RV 与 Van/Camper 两种搜法），未点 View more 复核，暂按订满记、待复核；2026-11-30 7 园复核：6/19、7/3、7/17 订满（View more 核实）；8/7 与 11-26 一致（24、88 号）；逐号清单已按本次现查全量更新; 2026-12-01 复查：6/19 第 13 行已定位——“Pull Thru 30A 狗围栏”（Paw Pen 30A，$121）6/19 不可订，已从条目删除（此前排除法猜测的标准 Pull Thru 50/30A 是错的）；6/19 现为 12 类；7/3 仅剩 1 类（Back In 50/30A 400 环，$103，仅剩 1 席）；各周末类型数 6/26=14、7/10=11、7/17=13、7/24=14、8/7=11、8/14=12、8/21=10、8/28=15（11-30 为 16，少 1 类），最低 $96；同类型价格随日期浮动（如 Back In 50/30A 铺装 $108–$113）; 2026-12-01 复查：8/28 View more 核实——园级“No Available Sites”是错的：44 位可订（Main 环 34 位 $56 全接驳、Left Beach 5 位 $51 水电、Right Beach 5 位；1 号 $56 全接驳、83 号 $51 水电 50A 已核实，Right Beach 费率未逐位展开、按同类海滩位 $51 暂记）；8/28 已从订满名单移除并加条目; 2026-12-03 复查（浏览器任务 A）：7/24 5→3、8/21 5→4、8/28 44→38（Main 16、Right 72 已订；Left 96、109 与 Main 30、40 号 ADA-only 不计）；6/26、7/10、8/7、8/14 与站上一致；6/19、7/3、7/17 订满本轮未复核（不在任务复核清单内），暂留 soldOutWeekends; 2026-12-04 复查 (浏览器任务 A)：8/7 2->1 (24 号已订)；6/19、7/3、7/17 订满复核仍 0、无退订；其余与站上一致 2026-12-05 复查：6/19 针对性复查已确认仅 Left Beach 109 号两晚可订、且为 ADA-only（一般用户无位），订满标记保留；7/3、7/17 订满；9/4 首查 25 位（Left Beach 95、109 号，1–60 环 22 位；85 号 ADA-only 未列）；9/11、9/18、9/25 搜索显示三区有位、窗口未开，待放号后现查；7/31 1–60 环有位（替补周末、无条目）。 2026-12-06 复查：9/4 24→20 位（45、47、48 号已订；109 号 Details 核实为 ADA-only，已从 Left Beach 行剔除，85 号亦 ADA-only 未列）；6/26 本轮环路筛查显示订满，与 12-05“Left Beach 有位”及站上条目矛盾（疑为本轮 6/26 单日筛查误差），条目未删、下轮针对性复核 6/26；6/19、7/3、7/17 订满。 2026-12-07 复查：6/26 47 号已订（条目已删、6/26 已记入 soldOutWeekends，全园 6/26 订满）；7/24 Left Beach 102 号已订；8/7 Left Beach 107、108 号退订回补（107、108 号费率按环路样例、未逐号核对）；8/21 1 号已订；8/28 3、47 号、Left Beach 104 号、Right Beach 68、74 号已订；9/4 30、40 号已订。 2026-12-08 复查：8/7 Sites 1-60 中 3、6、7、8、9 号退订回补（3 号费率按环路样例、未逐号核对）；9/4 Left Beach 95 号已订。 2026-12-09 复查：8/7 8 号已订（现 7 位）；9/4 22、23、37、38、39、60 号已订（现 11 位）；其余周末与站上一致；新评价已加入详情（Ian L.，Dec 8，5★；TheDyrt 计数 32→33）。 2026-12-10 复查：8/7 Left Beach 88 号、Sites 1-60 7 号已订（现 5 位）；其余周末与站上一致；TheDyrt 新评价 Ian L. 已从营地页公开列表下架（计数 33→32），站上已加注（详见详情）。 2026-12-11 复查：8/28 51、52、53 号已订（现 30 位）；9/4 5 号已订（现 10 位）；8/14 59 号退订回补（现 3 位）；TheDyrt 新评价 Ian L. 已重回营地页公开列表（计数 32→33），12-10 的下架加注已撤销（详见详情）。 2026-12-12 复查：7/24 Left Beach 86 退订回补（现 3 位）；8/21 6 号已订（现 29、41 号）；9/11 首查 68 位（Left Beach 13、Sites 1–60 46、Right Beach 9）；Ian L. 评价连续两轮在 TheDyrt 列表、计数 33 稳固。网页/官方路本轮无新评价。 2026-12-13 复查：7/10 54 号已订、订满（条目已删、记入 soldOutWeekends）；7/24 Left Beach 86 已订（现 33、Left Beach 106）；8/7 Left Beach 107、108 已订（现 3、6、9 号）；Ian L. Dec 8 评价连续三轮在 TheDyrt 列表、计数 33 稳固，详情已恢复入站、撤销下架加注。本轮无新评价。 2026-12-14 复查：8/7 Left Beach 88 号退订回补（现 4 位）；9/11 Left Beach 88 回补（现 69 位，抽查补核确认）；Ian L. Dec 8 评价连续四轮在 TheDyrt 列表、计数 33 稳固。本轮无新评价。 2026-12-15 复查：8/14 Left Beach 92、98 退订回补（现 5 位）；9/4 29 号已订（现 9 位）；9/11 抽查补核现 69 位与站上一致（今日初报 72/67 作废）；Ian L. Dec 8 评价连续五轮在 TheDyrt 列表、计数 33 稳固。本轮无新评价。 2026-12-16 复查：7/10 Right Beach 73、75、76、77 现查确认可订（条目已加回，昨日该格仅 ADA-only，抽查确认）；8/14 59 号已订（现 4 位）；9/11 现计数 68 位（站上清单 69 位差 1，逐号待下轮核）；Ian L. Dec 8 评价连续六轮在 TheDyrt 列表、计数 33 稳固。本轮无新评价。 2026-12-17 复查：8/28 现 26 位（清单已按今日逐号更正）；9/11 逐号定版 59 位（Left 84–86、Sites 与 Right 清单已更正，昨日 68 计数/69 清单差 1 结案）；Ian L. Dec 8 评价计数 33 连续七轮稳固。本轮无新评价。 2026-12-18 复查：7/10 现 3 位（Right 76 已订）；7/17 Sites 41 号退订回补（条目已加回、移出 soldOutWeekends，7/10 误记订满一并更正）；9/11 现 68 位（Left 环大批回补，清单已按今日逐号更正）；Ian L. 计数 33 连续八轮稳固。本轮无新评价。 2026-12-19 复查：7/10 Right 73、75 已订（现 77 一位）；7/17 Sites 41 已订、现订满（条目删、记 soldOutWeekends）；8/14 Left 98 已订；8/21 Left 93 回补；8/28、9/11 Left 96 回补；9/4 的 12、13 已订；9/18 首查 55 位入站；Ian L. 计数 33 连续九轮稳固。本轮无新评价。 2026-12-20 复查：8/21 Left Beach 93 已订（行已删，现 5/2）；9/4 的 1 号已订（现 9/6）；9/18 现 60/56（Left Beach 88 回补，清单已改）；Ian L. 计数 33 连续十轮稳固。本轮无新评价。 2026-12-21 复查：9/4 现 8/4 逐号定版（6、35、51、52 非 ADA）；9/11 现 72/67、9/18 现 57/52 完整清单定版；Ian L. 计数 33 连续十一轮稳固。本轮无新评价。 2026-12-22 复查：7/10 现仅 ADA-only 40、109、订满（条目删、记 soldOutWeekends）；9/4 现 16、21、24、46、49 非 ADA 清单定版（抽查补核确认）；9/11 现 73/68（+1 号待逐号）；9/18 现 56/52（96 ADA-only 已订）。本轮无新评价；Ian L. 计数 33 连续十二轮稳固。 2026-12-23 复查：仅 9/4 现 6/3（21、24 已订）；7/10 仍仅 ADA-only 订满；其余格不变。本轮无新评价；Ian L. 计数 33 连续十三轮稳固。 2026-12-24 复查：仅 8/21 现 4/1（29 已订）；其余格不变。本轮无新评价。 2026-12-25 复查：14 格全不变。本轮无新评价。 2026-12-26 复查：7/24 现 3/1（33 已订，仅 Left 106 非 ADA）；8/14 现 2（Left 92 已订）；8/28 现 27/23、9/11 现 72/68 清单核清；其余格不变；9/25 库存 87/83 明日首查。本轮无新评价。 2026-12-27 复查：9/25 首查 85/81 入站；6/26 Sites 18 回补移出 soldOut；9/11/9/18 清单更新。本轮无新评价。 2026-12-28 复查（原始/非 ADA）：6/19 1/0、6/26 3/1、7/3 0、7/10 2/0、7/17 0、7/24 3/1、7/31 1/0、8/7 1/1、8/14 3/3、8/21 3/1、8/28 27/23、9/4 4/2、9/11 71/66、9/18 53/48、9/25 90/85。本轮无新评价。 2026-12-28 第二遍：逐号清单已对齐入站（14 格；7/31 无条目、只记计数），more 占位已清。 2026-12-29 复查（原始/非 ADA）：6/19 1/0、6/26 3/1、7/3 0、7/10 2/0、7/17 0、7/24 3/1、7/31 1/0、8/7 1、8/14 2、8/21 3/1、8/28 23/19、9/4 3/1、9/11 72/67、9/18 53/49、9/25 85/80。清单逐号定版。本轮无新评价。 2026-12-30 复查（原始/非 ADA）：6/19 1/0、6/26 3/1、7/3 0、7/10 2/0、7/17 0、7/24 3/1、7/31 3/2、8/7 1、8/14 2、8/21 3/1、8/28 23/19、9/4 3/1、9/11 72/67、9/18 52/48、9/25 85/80。7/31 回补 S35、36（替补周末无条目、只记计数）；清单逐号定版。本轮无新评价。 2026-12-31 复查（原始/非 ADA）：6/19 1/0、6/26 3/1、7/3 0、7/10 2/0、7/17 0、7/24 3/1、7/31 1/0、8/7 1、8/14 2、8/21 3/1、8/28 23/19、9/4 3/1、9/11 69/64、9/18 52/48、9/25 85/80。7/31 的 S35、36 被订走（非 ADA 订满、仅剩 ADA S40，替补周末只记计数）；9/11 L92、R77、R78 被订走；清单逐号定版。官方新公告（Posted Dec 30, 2026）：Grays Harbor County 因侵蚀关闭 Grayland/Cranberry/Bonge 三处入海滩车道，立即生效、重开日未定（非营地关闭）。本轮无新评价。 2027-01-01 复查（原始/非 ADA）：6/19 1/0、6/26 3/1、7/3 0、7/10 2/0、7/17 0、7/24 3/1、7/31 1/0、8/7 1、8/14 2、8/21 3/1、8/28 21/17、9/4 2/0、9/11 69/64、9/18 52/48、9/25 80/75。8/28 S48、S56，9/4 S46（仅 ADA、非 ADA 订满记 soldOut），9/25 R67、R68、R72、R73、R74 被订走；清单逐号定版。海滩车道侵蚀关闭公告（Posted Dec 30）无重开更新。本轮无新评价。 2027-01-02 复查（原始/非 ADA）：6/19 2/1、6/26 3/1、7/3 0、7/10 2/0、7/17 0、7/24 3/1、7/31 1/0、8/7 1、8/14 2、8/21 3/1、8/28 20/16、9/4 2/0、9/11 68/63、9/18 52/48、9/25 72/67。6/19 回补 L91（1/0→2/1，移出 soldOut）；8/28 L93、9/11 S49、9/25 S59 与 L97、98、99、102、103、104、106 被订走；清单逐号定版。海滩车道关闭无重开更新。本轮无新评价。",
    soldOutWeekends: ["2027-07-03", "2027-07-17", "2027-07-10", "2027-09-04"],
  },
  {
    campId: 25,
    reason: "多数周末无普通位，盯退订",
    checkNote: "2026-11-26 复查：关闭升级已获官方一手证实（parks.wa.gov Alerts 页，2026-10-25 发布、至 2028-02-29）：海滩营地 18–50 号 2027-03-01 至 2028-02-28 关闭升级，1–16 号 2027-08-01 至 2028-02-28 关闭升级——纠正此前“18–50 号 2027-03-01 关闭不实、6–7 月仍可订”的说法。注意：goingtocamp 订位系统 2026-11-26 活查仍显示可订（6/19=11、6/26=20、7/10=13、7/17=16、7/24=9 个可计位，含 Upper Forest），与官方关闭公告冲突，待核实以哪边为准，订前以官方公告为准；7/3 仍订满（2026-11-24 计数）；8/7、8/14、8/21 无位；逐号清单待明日浏览器轮重抓；2026-11-27 复查：活查可计位 6/19=7、6/26=20、7/10=12、7/17=13、7/24=9（11-26：11、20、13、16、9）；7/3、8/7、8/14 复核确为空；8/21 的 'No Available Sites' 未点 View more 复核（浏览器中断前未完成），暂按订满记、待复核；逐号清单待下轮重抓；2026-11-30 8/28 现查：park 级 'No Available Sites'（RV 与 Van/Camper 两种搜法），未点 View more 复核，暂按订满记、待复核；与海滩营地关闭口径一致（18–50 号 2027-03-01 至 2028-02-28、1–16 号 2027-08-01 至 2028-02-28 关闭），Upper Forest 当晚亦无 RV 位；2026-11-30 View more 复核：8/21 真订满（Beach 园级“No Availability For Selected Booking Category”、位级 1、2 号 Unavailable；Upper Forest 园级 Unavailable、位级 51、52 号无位）；系统显示与海滩关闭公告一致，8/21 当晚 Beach 无位可订; 2026-12-01 复查：8/28 View more 核实——园级“No Available Sites”是错的：Upper Forest 9 位可订（53、56、58、62、66、67、68、72、75；53 号 $41 Economy、75 号 $46 Basic 已核实，其余 7 位费率未逐位展开、按 $46 暂记）；Beach Campground 当晚无位（与海滩营地关闭公告一致）；52 号 Restrictions 不计；8/28 已从订满名单移除并加条目; 2026-12-03 复查（浏览器任务 A）：6/19 全 9 位已订（仅剩 ADA-only 63 号），条目已删、记入 soldOutWeekends；6/26 20→13、7/10 16→5（Beach 4 号实为 $56）、7/17 21→4、7/24 10→3、8/28 9→12（56、58 号实为 $41）；7/3、8/7、8/14、8/21 仍订满；Upper Forest 63 号 ADA-only 不计; 2026-12-04 复查 (浏览器任务 A)：6/26 13->12 (24 号已订)、7/17 4->3 (26 号已订)；其余与站上一致；6/19、7/3、8/7、8/14、8/21 仍订满 (仅剩 ADA-only 63 号)；海滩营地关闭公告 (全部 50 个 Beach 位 2027-08-01 至 2028 年夏关闭) 待主 agent 定夺 2026-12-05 复查：6/19 环路显示 Upper Forest 有位（位号未逐个核对、可能仅 ADA 位），订满标记暂保留、下轮逐号核对；8/7、8/14、8/21 订满；9/4 首查 Upper Forest 64 号（63 号 ADA-only 未列），Beach 无位（8/1 起关闭）；9/11、9/18、9/25 搜索显示 Upper Forest 有位、窗口未开，待放号后现查；7/31 Upper Forest 有位（替补周末、无条目）。 2026-12-06 复查：6/19 仅剩 Upper Forest 63 号 ADA-only（订满保留）；9/4 与站上一致（Upper Forest 64 号；63 号 ADA-only 未列）；6/26 本轮环路筛查显示订满，与 12-05“Beach 有位”及站上条目矛盾（疑为本轮 6/26 单日筛查误差），条目未删、下轮针对性复核 6/26；7/3、8/7、8/14、8/21 订满。 2026-12-07 复查：6/26 Beach 26、30、49 号已订；7/17 Beach 35 号、7/24 Beach 33 号已订；8/28 Upper Forest 54、70、75 号已订；9/4 Upper Forest 64 号已订（条目已删、9/4 已记入 soldOutWeekends）。 2026-12-08 复查：6/26 Beach 25、28、32、33 号已订；8/28 Upper Forest 58 号已订；全部 50 个 Beach 位自 2027-08-01 起关闭至 2028-06-30（官方 2026-11-20 新版口径）。Campendium Beach 页渲染 10 条评价正文（基线 11 条）下轮重开复核。 2026-12-09 复查：6/26 Beach 14 号退订回补（条目已加）；其余周末与站上一致；全部 50 个 Beach 位自 2027-08-01 起关闭至 2028-06-30（官方 2026-11-20 新版口径）；Campendium 计数差异已裁决：10 条正文 + Wen607 空条目，基线 11 为计数口径差、无新评价。 2026-12-10 复查：7/10 Beach 4 号已订（现 4 位）；其余周末与站上一致。 2026-12-11 复查：与站上一致，无变化。 2026-12-12 复查：7/17 Beach 45 已订（现 27 号 1 位）；8/28 Upper Forest 67 已订（现 7 位）；9/11 0 位订满（记入 soldOutWeekends）。网页/官方路本轮无新评价；TheDyrt Beach 33。 2026-12-13 复查：仅替补周末 7/31 减 1 位（现 Beach 24、31、38、40，Upper Forest 73；站上无 7/31 块，只记此处）；其余周末与站上一致。本轮无新评价；TheDyrt Beach 33。 2026-12-14 复查：6/19 仅 Upper Forest 63 号（ADA-only，订满保留）；6/26 Beach 14 已订（现 5 位）；7/10 Beach 24 已订（现 43、46、48）；9/4 Upper Forest 64 号退订回补（条目已加回、移出 soldOutWeekends，63 号 ADA-only 未列）；替补 7/31 现 5 位（站上无 7/31 块）。本轮无新评价；TheDyrt Beach 33。 2026-12-15 复查：8/28 Upper Forest 52、56、66、68 已订（现 53、76、77，抽查补核确认）；替补 7/31 现 6 位（Upper 68、73、Beach 24、31、38、40）；6/19 仅 Upper 63 ADA-only 订满保留。本轮无新评价；TheDyrt Beach 33。 2026-12-16 复查：7/10 Beach 43 已订（现 46、48 两位）；替补 7/31 现 6 位不变。本轮无新评价；TheDyrt Beach 33。 2026-12-17 复查：9/4 现 0 位（原始 2 全 ADA-only，Upper 64 已订，条目已删、记入 soldOutWeekends）；其余与站上一致。本轮无新评价；TheDyrt Beach 33。 2026-12-18 复查：替补 7/31 现 5 位（Beach 24、31、38、40、Upper Forest 68，1 位已订）；其余与站上一致。本轮无新评价；TheDyrt Beach 33。 2026-12-19 复查：7/10 Upper Forest 53、7/17 Upper Forest 58 退订回补（条目已加）；9/18 首查 5 位入站。本轮无新评价；TheDyrt 33。 2026-12-20 复查：7/10 Beach 48、7/17 Beach 27 已订（行已删）；9/18 现 5/3（65、73 已订）；9/11 列表视图 1 晚无位（疑最少住宿限制）。本轮无新评价；TheDyrt 33。 2026-12-21 复查：7/10 Upper 77、7/17 Upper 79、8/21 Upper 77 退订回补（8/21 条目已加回、移出 soldOutWeekends）；9/18 现 4/2（51 已订）。本轮无新评价。 2026-12-22 复查：14 格全不变。本轮无新评价。 2026-12-23 复查：6/26 现 6/6（68 回补）；8/28 现 1/1（Upper 76、77 已订）；其余格不变。本轮无新评价。 2026-12-24 复查：7/10 现 2/2（Upper 53 已订）；7/24 现 1/1（Beach 31 已订）；9/18 现 3/1（Upper 52 已订）；其余格不变。本轮无新评价。 2026-12-25 复查：14 格全不变。本轮无新评价。 2026-12-26 复查：6/26 现 6（Beach 21、31、35、41、43 + Upper 68 回补，复核定版）；其余格不变；9/25 库存 Upper 24/23 明日首查。本轮无新评价。 2026-12-27 复查：9/25 首查 23/22 入站；9/4 Upper 64 回补移出 soldOut；9/18 现 Upper 58、64。本轮无新评价。 2026-12-28 复查（原始/非 ADA）：6/19 1/0、6/26 6/6、7/3 0、7/10 2/2、7/17 1/0、7/24 1/1、7/31 4/4、8/7 0、8/14 0、8/21 1/1、8/28 1/1、9/4 2/0、9/11 0、9/18 3/1、9/25 23/22。7/17、9/4 新订满删格记 soldOut（9/4 Upper 63A/64A 均 ADA-only）；Beach 8/1 起全不可订。本轮无新评价。 2026-12-28 第二遍：逐号清单已对齐入站（14 格；7/31 无条目、只记计数），more 占位已清。 2026-12-29 复查（原始/非 ADA）：6/19 1/0、6/26 6、7/3 0、7/10 2、7/17 1、7/24 1、7/31 4、8/7 0、8/14 0、8/21 0、8/28 2、9/4 2/0、9/11 0、9/18 3/1、9/25 23/22。7/17 回补 Upper 58（移出 soldOut）；8/21 新订满删格记 soldOut；Beach 8/1 起关。本轮无新评价。 2026-12-30 复查（原始/非 ADA）：6/19 1/0、6/26 5、7/3 0、7/10 2、7/17 1、7/24 1、7/31 4、8/7 0、8/14 0、8/21 0、8/28 1、9/4 2/0、9/11 0、9/18 3/1、9/25 23/22。清单逐号定版；Beach 8/1 起关。本轮无新评价。 2026-12-31 复查（原始/非 ADA）：6/19 1/0、6/26 5、7/3 0、7/10 1、7/17 1、7/24 1、7/31 4、8/7 0、8/14 0、8/21 0、8/28 1、9/4 2/0、9/11 0、9/18 3/1、9/25 23/22。7/10 的 U77 被订走；清单逐号定版；Beach 8/1 起关。本轮无新评价。 2027-01-01 复查（原始/非 ADA）：6/19 1/0、6/26 5、7/3 0、7/10 1、7/17 1、7/24 1、7/31 4、8/7 0、8/14 0、8/21 0、8/28 0、9/4 2/0、9/11 0、9/18 2/0、9/25 23/22。8/28 U53 被订走归零、9/18 U58 被订走（仅 ADA U63、64），两周六新订满记 soldOut；清单逐号定版；Beach 8/1 起关。本轮无新评价。 2027-01-02 复查（原始/非 ADA）：6/19 1/0、6/26 4、7/3 0、7/10 1、7/17 0、7/24 1、7/31 4、8/7 0、8/14 0、8/21 0、8/28 0、9/4 2/0、9/11 0、9/18 2/0、9/25 23/22。6/26 B31、7/17 U58 被订走（7/17 归零记 soldOut）；清单逐号定版；Beach 8 月仍无位。本轮无新评价。",
    soldOutWeekends: ["2027-07-03", "2027-08-07", "2027-08-14", "2027-06-19", "2027-09-11", "2027-09-04", "2027-08-21", "2027-08-28", "2027-09-18", "2027-07-17"],
  },
  {
    campId: 8,
    reason: "该周末订满，盯退订",
    checkNote: "2026-11-26 复查：7/24 Trailer 30 号已不在可订位（活查 0 位，条目已删、7/24 改订满）；8/7 West 117 号已不在可订位（活查 0 位，条目已删、8/7 改订满）；8/14 活查 7 位，Trailer 21 号 ADA-only 已删、现为 West 72–75、108–110 号；8/21 活查 2 位，West 86 号帐篷位已删、其余 5 位（102、105、115、121、122、123 号）中仅 2 位可订、逐号待核；6/19、7/3、7/17 仍订满（2026-11-25 口径，待下轮复核）；Beach Loop 9 周全满；2026-11-27 复查：6/19、7/3、7/24 的 'No Available Sites' 未点 View more 复核，暂按订满记、待复核；7/17、8/7 逐环可见仅 ADA-only/帐篷位、复核确为空；逐号清单待下轮重抓；2026-11-30 8/28 现查：仅 Trailer Loop 7 位（18、19、20、27、32、34、35，$51 水电）可订、18 号已测到复核页；West Loop 未出现（季节至 9/14）；2026-11-30 View more 复核：6/19、7/3、7/24 真订满（Trailer/Beach/West 三环均 Unavailable，Marina 无位），无隐藏位; 2026-12-03 复查（浏览器任务 A）：6/26、7/10（77 号）、8/14（7 位）、8/21（6 位）均已订满，条目已删、记入 soldOutWeekends；8/28 Trailer Loop 7 位不变（21 号 ADA-only 不计）；6/19、7/3、7/17、7/24、8/7 仍订满; 2026-12-04 复查 (浏览器任务 A)：8/28 7->5 (32、34 号已订)；其余订满周末仍订满；21 号 ADA-only 不计 2026-12-05 复查：6/19–7/24、8/7、8/21 订满；7/31 订满（Trailer 周六有位、周日无位）；8/14 仅 Trailer 21 号 ADA-only（仍按订满）；8/28 与站上一致（18–20、27、35 号，21 号 ADA-only）；9/4 首查 Trailer 22、25 号（21 号 ADA-only 未列），Beach/West 无位；9/11、9/18、9/25 搜索显示 Trailer 3–35 号有位（与旧注“仅 Trailer 8–17”不符，以 live 为准）、窗口未开，待放号后现查。 2026-12-06 复查：7/31 新出 Trailer 30 号（水电 $51，退订回补；替补周末、无条目）；8/14 仍订满（仅 21 号 ADA-only）；9/4 与站上一致（22、25 号）；6/19–7/24、8/7、8/21 订满。 2026-12-07 复查：8/28 Trailer 20 号已订（现 4 位）；其余周末与站上一致。 2026-12-08 复查：8/28 Trailer 19 号已订（现 3 位）；其余周末与站上一致。 2026-12-09 复查：与站上一致，无变化。 2026-12-10 复查：West Loop 口径 8/28、9/4 均 0 位，但站上基线为 Trailer Loop 口径——Trailer Loop 8/28 仍 3 位（27 号已订、17 号新出）、9/4 仅 25 号（22 号已订）；West Loop 0 位与站上“仅 Trailer Loop 有位”注记一致，不记订满；条目已按 Trailer Loop 更新。 2026-12-11 复查：Trailer Loop 17 号新出 7/17、7/24、8/7、8/14 四格（条目已插、已从 soldOutWeekends 移除）；8/28（17、18、35 号）与 9/4（25 号）不变；8/21 仍 0 位、继续 soldOut；West Loop 13 个周六全 0 位为限制（Restrictions/Not Operating）、非订满；9/11 搜索显示 Trailer 30 位（窗口未开、待结算页验证）。 2026-12-12 复查：Trailer 17 号 7/17、7/24、8/14 已订（条目已删、记回 soldOutWeekends；8/7 17 号仍在）；8/28 17 号已订（现 18、35 号）；9/11 首查 Trailer 30 位（11 号不可订；West Loop 至 9/14、Beach Loop 0 位）；West Loop 全 0 为限制、非订满。网页/官方路本轮无新评价；TheDyrt 24。 2026-12-13 复查：Trailer 17 号 8/7 已订、订满（条目已删、记入 soldOutWeekends）；9/11 Trailer 30 位不变；West Loop 全 0 为限制、非订满。本轮无新评价；TheDyrt 24。 2026-12-14 复查：9/11 Trailer 35 号已订（现 29 位，抽查补核确认）；8/28 现 18、35 号，9/4 现 25 号（21 号 ADA-only 不计）；West Loop 全 0 为限制、非订满。本轮无新评价；TheDyrt 24。 2026-12-15 复查：9/11 Trailer 7 号已订（现 28 位）；其余与站上一致，West Loop 全 0 为限制。本轮无新评价；TheDyrt 24。 2026-12-16 复查：替补 7/31 Trailer 现 30 号 1 位（昨日 2 位）；其余与站上一致。本轮无新评价；TheDyrt 24。 2026-12-17 复查：替补 7/31 Trailer 30 号 1 位不变；其余与站上一致。本轮无新评价；TheDyrt 24。 2026-12-18 复查：13 周六与站上全一致（替补 7/31 Trailer 30 号 1 位）。本轮无新评价；TheDyrt 24。 2026-12-19 复查：13 周六不变；9/18 首查 Trailer 28 位入站。本轮无新评价；TheDyrt 24。 2026-12-20 复查：14 周六全不变。本轮无新评价；TheDyrt 24。 2026-12-21 复查：9/11 Trailer 现 27（12 已订）；其余格不变。本轮无新评价。 2026-12-22 复查：9/18 现 Trailer 28/28（ADA-only 21 已订）；其余格不变。本轮无新评价。 2026-12-23 复查：9/11 现 Trailer 26（3 号已订）；9/18 现 28/27 清单已改；其余格不变。本轮无新评价。 2026-12-24 复查：14 格全不变。本轮无新评价。 2026-12-25 复查：14 格全不变。本轮无新评价。 2026-12-26 复查：14 格全不变；9/25 库存 Trailer 32/31 明日首查。本轮无新评价。 2026-12-27 复查：9/25 首查 Trailer 32/31 入站；9/18 清单更新。本轮无新评价。 2026-12-28 复查（原始/非 ADA）：6/19 0、6/26 0、7/3 0、7/10 0、7/17 0、7/24 0、7/31 1/1、8/7 0、8/14 1/0、8/21 0、8/28 3/2、9/4 1/1、9/11 26/25、9/18 28/27、9/25 32/31。本轮无新评价。 2026-12-28 第二遍：逐号清单已对齐入站（14 格；7/31 无条目、只记计数），more 占位已清。 2026-12-29 复查（原始/非 ADA）：6/19 0、6/26 0、7/3 0、7/10 0、7/17 0、7/24 0、7/31 1、8/7 0、8/14 1/0、8/21 0、8/28 3/2、9/4 1、9/11 26、9/18 28/27、9/25 32/31。Trailer Loop 清单逐号定版。本轮无新评价。 2026-12-30 复查（原始/非 ADA）：6/19 0、6/26 0、7/3 0、7/10 0、7/17 0、7/24 0、7/31 1、8/7 0、8/14 1/0、8/21 0、8/28 3/2、9/4 1、9/11 26、9/18 28/27、9/25 32/31。Trailer Loop 清单逐号定版，与昨日逐格一致。本轮无新评价。 2026-12-31 复查（原始/非 ADA）：6/19 0、6/26 0、7/3 0、7/10 0、7/17 0、7/24 0、7/31 1、8/7 0、8/14 1/0、8/21 0、8/28 3/2、9/4 1、9/11 26、9/18 28/27、9/25 32/31。Trailer Loop 清单逐号定版，与昨日逐格一致。本轮无新评价。 2027-01-01 复查（原始/非 ADA）：6/19 0、6/26 0、7/3 0、7/10 0、7/17 0、7/24 0、7/31 1、8/7 0、8/14 1/0、8/21 0、8/28 3/2、9/4 1、9/11 26、9/18 27/26、9/25 32/31。Trailer Loop 清单逐号定版；9/18 的 3 被订走，其余与昨日一致。本轮无新评价。 2027-01-02 复查（原始/非 ADA）：6/19 0、6/26 0、7/3 0、7/10 0、7/17 0、7/24 0、7/31 1、8/7 0、8/14 1/0、8/21 0、8/28 3/2、9/4 1、9/11 24、9/18 27/26、9/25 32/31。Trailer Loop 清单逐号定版；9/11 的 14、27 被订走；9/25 首查 17 号暂缺、二/三遍复核已回补与昨日一致（疑购物车暂占）；其余不变。本轮无新评价。",
    soldOutWeekends: ["2027-06-19", "2027-07-03", "2027-06-26", "2027-07-10", "2027-08-21", "2027-07-17", "2027-07-24", "2027-08-14", "2027-08-07"],
  },
  {
    campId: 44,
    reason: "多数周末仅剩 ADA 位，盯退订",
    checkNote: "2026-11-25 复查：7/24 新有位（Bay Loop 151 号，全接驳 $56、70 英尺垫，非 ADA）；8/21 Bay 153 号、Cove 66、78 号本轮未复核 ADA/接驳，不动；Dune 6/19、7/3 确认订满（仅 ADA 323 号有位，不计）；2026-11-24 新增位未逐号核对接驳/ADA：Bay 153、Cove 66、78 号；2026-11-26 复查：7/10 活查 0 位（Dune 110 号已不在可订位，条目已删、7/10 改订满）；8/21 活查 7 位，Bay 153 号 ADA-only 已删、本站无 Cove 环（66、78 号已删），现余 Dune 318、319、326 与 Sage 305–310 号 9 位、与活查 7 位差 2 位、逐号待核；7/17 活查 2 位（站上 4 位）、7/24 活查 1 位（站上 1 位）；逐号清单待明日浏览器轮重抓；2026-11-27 复查：6/19 的 'No Available Sites' 未点 View more 复核，暂按订满记、待复核；7/3、7/10 逐环可见仅 ADA-only 位、复核确为空；逐号清单待下轮重抓；2026-11-30 8/28 现查：park 级 'No Available Sites'，未点 View more 复核，暂按订满记、待复核；2026-11-30 View more 复核：6/19 非订满——Dune Loop 325 号（$43 无接驳）可订，已加条目并从订满名单移除；7/3、7/10 实际订满（仅剩 ADA 位：7/3 的 Dune 323、7/10 的 Sage 303、Dune 323、Dune 110 全接驳）; 2026-12-01 复查：8/28 View more 核实——园级“No Available Sites”是错的：38 位可订（Sage 13 位、Dune 9 位、Bay 10 位、Cove 6 位；325 号 $43 无接驳、132/56 号 $56 全接驳已核实；Sage 未展开位按 $43、Bay/Cove 未展开位按 $56 全接驳暂记）；Dune 323、110 号与 Sage 303 号为 ADA-only、不计；8/28 已从订满名单移除并加条目; 2026-12-03 复查（浏览器任务 A）：7/10 非订满（Sage 36、48 号 $56 全接驳，已加条目并从 soldOutWeekends 移除）；7/17 Sage 3 号实为 $56（站上 $43 已纠正）、Sage 6 与 Bay 143 已订；8/21 Dune 326、Sage 309 已订；8/28 39→33（Dune 325、Bay 148 已订；Bay 153、154 与 Cove 76 ADA-only 不计；Sage 9、12、13、14 号实为 $56）；7/3 仍订满（仅剩 ADA-only Dune 323）；Sage 303、Dune 323、Dune 110、Bay 154、Bay 153、Cove 76 ADA-only 不计; 2026-12-04 复查 (浏览器任务 A)：7/10 新订满 (36、48 号已订，条目已删、记入 soldOutWeekends；12-03 刚报的取消位已被订走)、7/17 2->4 (新增 311、312 号)、8/28 33->31 (132、135 号已订)；其余与站上一致；7/3 仍订满 (仅剩 ADA-only Dune 323)；Sage 303、Dune 323、Dune 110、Bay 153/154、Cove 76 号 ADA-only 不计 2026-12-05 复查：7/24 新订满（条目已删、记入 soldOutWeekends）；7/10 订满；7/3 环路显示 Dune 有位（位号未逐个核对、可能仅 ADA 位），订满标记暂保留、下轮逐号核对；9/4 首查 93 位（Sage 30、Dune 24、Bay 25、Cove 14；1、51、132 号全接驳 $56、315 号无接驳 $43 已核）；9/11、9/18、9/25 搜索显示四环有位、窗口未开，待放号后现查；7/31 Dune、Sage 有位（替补周末、无条目）。 2026-12-06 复查：7/24 新出 Bay 151 号（全接驳 $56，退订回补；条目已加、7/24 已从 soldOutWeekends 移除）；7/3 仅剩 Dune 323 号 ADA-only（订满保留）；7/10 仅剩 Sage 303、Dune 323、110 号 ADA-only（订满保留）；9/4 93→85 位（Sage 11 号、Dune 82、83、96、99 号已订；303、110、323 号 ADA-only 已剔）；6/26 本轮环路筛查显示订满，与 12-05“Dune、Sage、Bay 有位”矛盾（站上 6/26 无条目），下轮针对性复核 6/26；9/11 搜索有位仅为投影（窗口 12-11 开）。 2026-12-07 复查：8/28 Sage 12、13 号已订；9/4 85–67 位（Bay 133、135–137、144、152–154 号、Cove 52、66 号、Dune 81、84、90、316、317 号、Sage 4、6、7 号已订）。 2026-12-08 复查：9/4 67–60 位（Sage 8、Bay 138、139、151、155、164、165 号已订，Cove 52 号退订回补）；其余周末与站上一致。 2026-12-09 复查：7/10 Cove 71 号退订回补（条目已加并移出 soldOutWeekends）；7/17 Cove 71 号退订回补；8/21 Sage 305、306 号已订；8/28 Cove 62 号已订；9/4 Sage 10、12、13、Dune 92、93、Bay 146 号已订（现 54 位）；其余周末与站上一致；新评价已加入详情（Timothy C.，Dec 7，4★，Sage Loop；该条按 Dee A. 前例收录、重排/回补未排除）。 2026-12-10 复查：8/28 Dune 317、Bay 145、152、166 号已订（现 24 位）；其余周末与站上一致。 2026-12-11 复查：6/19 新订满（Dune 325 号已订，条目已删并记入 soldOutWeekends）；7/17 Sage 308 号退订回补（现 6 位）；8/21 Sage 308 号已订（现 4 位）；8/28 Sage 310、Sage 9 号已订（现 22 位）；9/4 Bay 134、Cove 67 号已订（现 52 位）。 2026-12-12 复查：7/17 Sage 311、312 已订、Dune 326 退订回补（现 5 位）；9/4 Sage 1、2、3 已订（现 49 位）；9/11 首查 53 位（Sage 26、Dune 14、Bay 5、Cove 8）；ADA-only 位未出现。网页/官方路本轮无新评价；TheDyrt Bay 12/Cove 6/Dune 7/Sage 7（Timothy C. Dec 7 仍在）。 2026-12-13 复查：7/10 Cove 71 已订、订满（条目已删、记入 soldOutWeekends）；7/17 Sage 311、312 退订回补（现 7 位）；9/11 Sage 7、21、22、47、306、Cove 56 已订（现 47 位）。本轮无新评价；TheDyrt Bay 12/Cove 6/Dune 7/Sage 7（Timothy C. Dec 7 仍在）。 2026-12-14 复查：8/14 Dune 313 退订回补（现 6 位）；8/28 Dune 313–316、321 已订（现 17 位，抽查补核确认）；9/11 Dune 121、129、130 已订（现 44 位；清单中 Sage 306 与计数差 1 位、未入站待下轮核）。本轮无新评价；TheDyrt Bay 12/Cove 6/Dune 7/Sage 7（Timothy C. Dec 7 仍在）。 2026-12-15 复查：7/17 Dune 326、Cove 71 已订、Cove 66 回补（现 6 位，7/10 仍仅 Dune 110 ADA-only 订满）；8/28 Cove 76 回补（现 18 位）；9/4 Sage 21、22、23、26 已订、Cove 66 回补（现 47 位）；9/11 Sage 49、Bay 151 已订（现 42 位，Sage 306 不在列）；Dune 110、323 均为 ADA-only 已抽查确认（今日初报 110 可订作废）；主船坡道一条车道 12 月中关闭至 2027 年春，详情已补记。本轮无新评价；TheDyrt Bay 12/Cove 6/Dune 7/Sage 7（Timothy C. Dec 7 仍在）。 2026-12-16 复查：7/10 仍仅 ADA-only（Sage 303、Dune 110/323）订满；7/17 Sage 308、Cove 66 已订（现 4 位）；8/14 Dune 326 回补（现 7 位）；8/21 Sage 13、Bay 153 回补（现 6 位）；8/28 现 18 位、9/4 现 48 位、9/11 现 42 位（抽查清单更正后与站上一致，今日初报号作废）；船坡道车道关闭维持。本轮无新评价；TheDyrt Bay 12/Cove 6/Dune 7/Sage 7（Timothy C. Dec 7 仍在）。 2026-12-17 复查：替补 7/31 现 3 位（Sage 301、Dune 319、Bay 138）；8/14 Sage 312 回补（现 8 位）；8/21 现 5 位（Sage 13、Bay 153 已订，Cove 56 现查在列）；8/28 Cove 76 已订（现 17 位）；9/4 现 44 位（Sage 5、Cove 66 已订，Cove 52 在列，清单已按今日逐号更正）；7/10 仍仅 ADA-only 订满；船坡道车道关闭维持。本轮无新评价；TheDyrt Bay 12/Cove 6/Dune 7/Sage 7（Timothy C. Dec 7 仍在）。 2026-12-18 复查：6/26 现订满（原始 3 全 ADA-only，条目已删、记入 soldOutWeekends）；8/21 补核现 4 位（Sage 307、310、Dune 318、319，Cove 56 已订、Cove 78 为 ADA-only）；8/28 Cove 76 回补（现 18 位）；9/11 Cove 78 回补（现 43 位）；船坡道关闭维持。本轮无新评价；TheDyrt Bay 12/Cove 6/Dune 7/Sage 7（Timothy C. Dec 7 仍在）。 2026-12-19 复查：7/10 Dune 325 退订回补（条目已加、移出 soldOutWeekends）；8/21 Dune 88、Bay 153 回补（现 5 位）；9/11 Sage 30 已订（现 42 位）；9/18 首查 77 位入站；API 与 UI 计数不调和、以 UI 清单为准。本轮无新评价；TheDyrt Bay 12/Cove 6/Dune 7/Sage 7。 2026-12-20 复查：8/21 Cove 68 退订回补（现 10/6，行已加）；9/4 现 UI 49（Cove 56、80 已订，清单已改）；9/18 现 UI 80/72（Sage 多 1 号、Cove 79 已订，清单已逐号裁决，报告清单合计与 UI 计数差待下轮核）；船坡道关闭维持。本轮无新评价；TheDyrt Bay 12/Cove 6/Dune 7/Sage 7。 2026-12-21 复查：7/17 现 6/4（+1 为 Bay 154 ADA-only，站上清单不变）；8/14 Cove 79 退订回补（现 11/9）；9/4 现 48/41（Bay 142 已订、Cove 66 回补，重复行已删）；9/18 现 80/72 完整清单定版、合计与 UI 一致（昨日差结案）。本轮无新评价。 2026-12-22 复查：8/14 现 10/8（Cove 79 已订）；8/21 现 8/5（Bay 153、Dune 318 已订）；8/28 现 19/16（Dune 326、Cove 76 已订/剔除）；9/4 现 47/40（Dune 89 已订）；9/11、9/18 计数不变。本轮无新评价。 2026-12-23 复查：8/21 现 9/6（Bay 147 回补）；8/28 现 20/17（Bay 147、Sage 310–312 回补，Sage 304–306 已订）；9/4 现 46/40（Dune 318 已订）；其余格不变。本轮无新评价。 2026-12-24 复查：8/21 现 7/4（Bay 147、Dune 88 已订）；9/4 现 42/35 清单按今日逐号改；9/18 现 78/70（清单暂留）；其余格不变。本轮无新评价。 2026-12-25 复查：8/28 现 19/16 清单已改（Bay 147 已订）；9/4 现 41/34（Bay 132 已订）；9/18 现 75/67 完整清单逐号定版；其余格不变；新指南 rv-guy Dec 24 四园总指南涉本园（非评价，入站待裁）。本轮无新评价。 2026-12-26 复查：7/10 现 0 非 ADA（Dune 325 已订，条目删、记 soldOutWeekends）；8/14 现 10/8（Sage 303 为 ADA-only）；9/11 现 45/40 清单逐号定版；其余格不变；9/25 库存 141/132 明日首查。本轮无新评价。 2026-12-27 复查：9/25 首查 139/130 入站；7/17 Bay 163 回补；9/4/9/11/9/18 清单更新。本轮无新评价。 2026-12-28 复查（原始/非 ADA）：6/19 1/0、6/26 3/0、7/3 1/0、7/10 3/0、7/17 7/5、7/24 1/1、7/31 4/3、8/7 3/1、8/14 10/8、8/21 6/3、8/28 20/18、9/4 32/26、9/11 43/39、9/18 74/68、9/25 139/132。本轮无新评价。 2026-12-28 第二遍：逐号清单已对齐入站（14 格；7/31 无条目、只记计数），more 占位已清。 2026-12-29 复查（原始/非 ADA）：6/19 1/0、6/26 3/0、7/3 1/0、7/10 3/0、7/17 6/4、7/24 1、7/31 4/3、8/7 3/1、8/14 10/8、8/21 6/3、8/28 18/13、9/4 31/23、9/11 43/39、9/18 72/65、9/25 138/129。清单逐号定版。本轮无新评价。 2026-12-30 复查（原始/非 ADA）：6/19 1/0、6/26 3/0、7/3 1/0、7/10 3/0、7/17 6/4、7/24 1、7/31 4/3、8/7 3/1、8/14 12/10、8/21 6/3、8/28 18/13、9/4 29/21、9/11 43/39、9/18 72/65、9/25 135/126。清单逐号定版。本轮无新评价。 2026-12-31 复查（原始/非 ADA）：6/19 1/0、6/26 3/0、7/3 1/0、7/10 3/0、7/17 6/4、7/24 1、7/31 4/3、8/7 3/1、8/14 12/10、8/21 6/3、8/28 13/8、9/4 29/22、9/11 43/39、9/18 70/63、9/25 134/125。8/28 Sage304、305、306、308、309，9/18 Dune129、Bay165，9/25 Bay150 被订走；9/4 非 ADA 新增 Sage31（ADA 显示数 8→7，哪号未定位）；ADA-only 按资源描述判定共 9 号（Sage303、Dune110/323、Bay144/153/154、Cove66/76/78，Cove60/63/65 描述与非 ADA 位无异、不再列 ADA）；清单逐号定版。本轮无新评价。 2027-01-01 复查（原始/非 ADA）：6/19 1/0、6/26 3/0、7/3 1/0、7/10 3/0、7/17 6/4、7/24 1、7/31 4/3、8/7 3/1、8/14 12/10、8/21 6/3、8/28 13/8、9/4 29/22、9/11 43/39、9/18 68/61、9/25 132/123。9/18 Bay137、Bay152，9/25 Bay149、Bay152 被订走；ADA-only 共 9 号口径延续；清单逐号定版。本轮无新评价。 2027-01-02 复查（原始/非 ADA）：6/19 1/0、6/26 3/0、7/3 1/0、7/10 3/0、7/17 7/5、7/24 1、7/31 4/3、8/7 3/1、8/14 10/8、8/21 6/3、8/28 13/8、9/4 28/21、9/11 43/39、9/18 66/59、9/25 127/118。7/17 回补 Dune313；8/14 Dune121、Dune326，9/4 Bay145，9/18 Bay132、Bay146，9/25 Cove75、Dune124-127 被订走；8/28 Sage302 没了、Dune88 回补；ADA-only 共 9 号口径延续；清单逐号定版。本轮无新评价。",
    soldOutWeekends: ["2027-07-03", "2027-06-19", "2027-06-26", "2027-07-10"],
  },
  {
    campId: 27,
    reason: "该周末无普通位，盯退订",
    checkNote: "2026-11-24 复查：7/3 订满；其余 8 个周末环级显示有位；8/21 减 23 号；站上号数未逐号核实（现查为 1 Tent 口径，剩余位可能仅 ADA/帐篷位）；未解决：6/26 环级号数未核实；2026-11-26 复查：活查可计位 8/21=29（站上 33；逐号清单待明日浏览器轮重抓）；2026-11-27 本轮未查（浏览器会话中断），仍为 2026-11-26 数据；下轮优先补查；2026-11-30 8/28 现查：park 级 'No Available Sites'，未点 View more 复核，暂按订满记、待复核；2026-11-30 7 园复核：6/26、7/3 订满；8/7、8/14、8/21 位数大增（19/21/28 位，多为取消后放出）；57 号垫位机动性差、8/21 的 25 号排水差·pull-through；逐号清单已按本次现查全量更新; 2026-12-01 复查：8/28 View more 核实——园级“No Available Sites”是错的：49 位可订（1 号 $46 水电已核实；3、13、15、17、19、20、23、26、28、30–32、34、37、38、47、48 号费率未逐位展开、按全接驳 $51 暂记）；S1/S2 shelter Restrictions、61–66 号 Non-Reservable、C1–C5/56D–60D 无位，均不计；8/28 已从订满名单移除并加条目; 2026-12-03 复查（浏览器任务 A）：6/19 仅剩 40 号（39 号已订）；8/28 49→45（13 位已订、新增 9 位，3、13、20、26、28、37 号实为 $56）；其余周末与站上一致；6/26、7/3 仍订满；55 号 ADA-only 不计; 2026-12-04 复查 (浏览器任务 A)：各周末均与站上一致、无变化；6/26、7/3 仍订满；55 号 ADA-only 不计 2026-12-05 复查：6/26 环路显示有位（位号未逐个核对、可能仅 ADA 位），订满标记暂保留、下轮逐号核对；7/3 订满；其余周末有位；9/4 首查 34 位（2 号全接驳 $56 已核）；9/11、9/18、9/25 搜索显示有位、窗口未开，待放号后现查；7/31 有位（替补周末、无条目）。 2026-12-06 复查：6/26 仅剩 55 号 ADA-only（订满保留；12-05“环路显示有位”即此 ADA 位）；9/4 34→33 位（55 号 ADA-only 已从行内剔除）；7/3 订满；9/11 搜索有位仅为投影（窗口 12-11 开）。 2026-12-07 复查：与站上一致，无变化；Loop 1 重开日仍未公布。 2026-12-08 复查：8/7 3、56 号退订回补；8/28 56 号已订；Loop 1 重开日仍未公布。 2026-12-09 复查：与站上一致，无变化；Loop 1 重开日仍未公布。 2026-12-10 复查：与站上一致，无变化；Loop 1 重开日仍未公布。 2026-12-11 复查：8/7 3、57、59 号已订、28、38 号退订回补（现 20 位）；8/28 3 号已订（现 43 位）；其余周末与站上一致；Loop 1 重开日仍未公布。 2026-12-12 复查：9/4 14 号已订（现 32 位）；9/11 首查 43 位；其余周末与站上一致；55 号 ADA-only 不计。网页/官方路本轮无新评价；TheDyrt 14。 2026-12-13 复查：8/21 21 号已订（现 27 位）；新评价 1 条 TheDyrt Sarah S. Dec 12, 2026 4 星已加入详情（计数 14→15、聚合 4.2）；55 号 ADA-only 不计。 2026-12-14 复查：7/24 49 号已订（现 10 位）；9/11 28 号已订（现 42 位）；55 号 ADA-only 不计。本轮无新评价；TheDyrt 15（Sarah S. Dec 12 仍在列表）。 2026-12-15 复查：8/14 8 号已订（现 20 位）；8/28 43 号已订（现 42 位）；55 号 ADA-only 不计。本轮无新评价；TheDyrt 15（Sarah S. Dec 12 仍在列表）。 2026-12-16 复查：9/4 35、37 号已订（现 30 位）；55 号 ADA-only 不计。本轮无新评价；TheDyrt 15（Sarah S. Dec 12 仍在列表）。 2026-12-17 复查：13 周六与站上全一致。本轮无新评价；TheDyrt 15（Sarah S. Dec 12 仍在列表）。 2026-12-18 复查：9/11 现 41 位（3、25 号已订，28 号回补）；其余与站上一致。本轮无新评价；TheDyrt 15（Sarah S. Dec 12 仍在列表）。 2026-12-19 复查：7/17 的 7 号已订（现 9、39、45）；9/4 的 3 号已订（现 29 位）；9/18 首查 43 位入站；系统单图无 loop 标注、Loop 1 重开仍无法核实。本轮无新评价；TheDyrt 15。 2026-12-20 复查：9/4 现 28/27（18、21 已订，清单已改，基线 30/29）；其余格计数不变。本轮无新评价；TheDyrt 15。 2026-12-21 复查：6/19 现仅 55 ADA-only、40 已订（条目删、记 soldOutWeekends）；7/24 现 9/8 逐号定版；8/7 现 21/20、8/14 现 16/15（55 ADA-only 入清单，排 ADA 各少 1，清单暂留）；9/4 现 27/26 逐号定版。本轮无新评价。 2026-12-22 复查：6/19 现 40 号退订回补（条目加回、移出 soldOutWeekends，抽查补核确认）；7/10 现仅 2 号（9 已订）；7/24、9/4 清单逐号定版（抽查补核确认 7/24）；8/7、8/14 清单与站上一致。本轮无新评价。 2026-12-23 复查：8/21 现 27/26（45 已订）；9/4 现 26/25（50 已订）；6/19 的 40 号仍在；其余格不变。本轮无新评价。 2026-12-24 复查：仅 8/14 现 15/14 清单已改；其余格不变。本轮无新评价。 2026-12-25 复查：14 格全不变。本轮无新评价。 2026-12-26 复查：8/21 现 26/25、8/28 现 42/41 清单逐号改（55 ADA-only）；其余格不变；9/25 库存 50/49 明日首查。本轮无新评价。 2026-12-27 复查：9/25 首查 49/48 入站；9/11 清单更新。本轮无新评价。 2026-12-28 复查（原始/非 ADA）：6/19 1/1、6/26 1/0、7/3 0、7/10 1/1、7/17 2/2、7/24 8/7、7/31 5/4、8/7 21/20、8/14 15/14、8/21 26/25、8/28 42/41、9/4 24/24、9/11 42/41、9/18 43/43、9/25 49/48。本轮无新评价。 2026-12-28 第二遍：逐号清单已对齐入站（14 格；7/31 无条目、只记计数），more 占位已清。 2026-12-29 复查（原始/非 ADA）：6/19 1、6/26 1/0、7/3 0、7/10 1、7/17 2、7/24 8/7、7/31 5/4、8/7 21/20、8/14 15/14、8/21 26/25、8/28 41/40、9/4 24、9/11 42/41、9/18 43、9/25 49/48。清单逐号定版；禁 star。本轮无新评价。 2026-12-30 复查（原始/非 ADA）：6/19 1、6/26 1/0、7/3 0、7/10 0、7/17 2、7/24 9/8、7/31 5/4、8/7 21/20、8/14 15/14、8/21 22/21、8/28 41/40、9/4 24、9/11 42/41、9/18 43、9/25 49/48。7/10 的 2 号订满删格记 soldOut；7/24 清单 8 号=非 ADA 8、原始 9 含 ADA 55，计数与清单一致（昨日差 1 结案）；禁 star。本轮无新评价。 2026-12-31 复查（原始/非 ADA）：6/19 1、6/26 1/0、7/3 0、7/10 0、7/17 1、7/24 9/8、7/31 5/4、8/7 21/20、8/14 15/14、8/21 22/21、8/28 40/39、9/4 24、9/11 42/41、9/18 43、9/25 47/46。7/17 的 45、8/28 的 20、9/25 的 5、7 被订走；清单逐号定版；禁 star。本轮无新评价。 2027-01-01 复查（原始/非 ADA）：6/19 1、6/26 1/0、7/3 0、7/10 0、7/17 1、7/24 9/8、7/31 5/4、8/7 21/20、8/14 15/14、8/21 22/21、8/28 42/41、9/4 24、9/11 42/41、9/18 43、9/25 46/45。8/28 回补 7、8 号（40/39→42/41）；9/25 的 54 被订走；清单逐号定版；禁 star。本轮无新评价。 2027-01-02 复查（原始/非 ADA）：6/19 1、6/26 1/0、7/3 0、7/10 0、7/17 1、7/24 8/7、7/31 5/4、8/7 21/20、8/14 15/14、8/21 22/21、8/28 42/41、9/4 24、9/11 42/41、9/18 40、9/25 46/45。7/24 的 40、9/18 的 21、22、24 被订走；清单逐号定版；禁 star。新提及 1 条：小红书梦中的湛蓝 2027-01-01 05:03 PT 跨年日间看雪景（非露营评价），已入详情。",
    soldOutWeekends: ["2027-06-26", "2027-07-03", "2027-07-10"],
  },
  {
    campId: 28,
    reason: "华盛顿州立公园 9 个月窗口已开，在盯盘范围",
    checkNote: "2026-11-24 复查：Upper 9 个周末均有位（Upper 2 号逐号核实非 ADA（$43）、8 个周末新增可订位，7/17 除外）；Lower 6/19、6/26、7/10、7/17、7/24、8/21 有位，7/3、8/7、8/14 订满；Lower 86 号（6/26）、84 号（7/17）、95 号（7/24）新增；2026-11-24 新增位未逐号核对接驳/ADA：Lower 86、84、95 号；2026-11-26 复查：活查可计位 6/19=9、7/3=8、7/10=14、7/17=4、7/24=11、8/7=15、8/14=25、8/21=24（站上 13、10、16、5、15、19、28、29；逐号清单待明日浏览器轮重抓）；2026-11-27 本轮未查（浏览器会话中断），仍为 2026-11-26 数据；下轮优先补查；2026-11-30 8/28 现查：park 级 'No Available Sites'，未点 View more 复核，暂按订满记、待复核；2026-11-30 7 园复核（浏览器任务 B）：6/19 仅剩 Lower 60、65（11-26 的 13 位多为已订或 Restrictions 位）；6/26、7/3 订满；7/24 新增 Lower 95；8/7、8/14、8/21 仅剩 Upper 无接驳位；逐号清单已按本次现查全量更新; 2026-12-01 复查：8/28 View more 核实——园级“No Available Sites”是错的：42 位可订（Lower 6 位：71 号 $31 无接驳已核实，73、84、86、105、106 号接驳/费率未逐位展开、按全接驳 $51 暂记；Upper 36 位无接驳：19、22、30、33–35 号 $37 已核实，1 号 $43 已核实，其余 Upper 位费率未逐位展开、按 $43 暂记）；8/28 已从订满名单移除并加条目; 2026-12-03 复查（浏览器任务 A）：7/10 新增 Lower 51 号、7/24 新增 Lower 90 号、8/28 42→12（Lower 105、106 号实为 $43 无接驳）；其余周末与站上一致；6/26、7/3 仍订满；Lower 84 号 ADA-only 不计; 2026-12-04 复查 (浏览器任务 A)：7/10 5->4 (42 号已订)、8/21 7->6 (44 号已订)；其余与站上一致；6/26、7/3 仍订满；Lower 84 号 ADA-only 不计 2026-12-05 复查：6/26 环路显示 Lower 有位（位号未逐个核对、可能仅 ADA 位），订满标记暂保留、下轮逐号核对；7/3 订满；其余周末有位；9/4 首查 Upper 30、33–35、37 号（30 号无接驳 $37 已核），Lower 无位；9/11、9/18、9/25 搜索显示两环有位、窗口未开，待放号后现查；7/31 两环均有位（替补周末、无条目）。 2026-12-06 复查：6/26 仅剩 Lower 86 号 ADA-only（订满保留；12-05“Lower 有位”即此 ADA 位）；9/4 与站上一致（Upper 30、33–35、37 号，Lower 无位）；7/3 订满；9/11 搜索有位仅为投影（窗口 12-11 开）。 2026-12-07 复查：7/17 Lower 55 号退订回补（费率按环路样例、未逐号核对）；8/14 Upper 24 号已订；8/28 Lower 106 号已订；9/4 Upper 37 号已订。 2026-12-08 复查：8/28 Upper 37 号已订；9/4 Upper 37 号退订回补。 2026-12-09 复查：6/19 Lower 60 号已订；7/17 Lower 55 号已订；8/14 Upper 19、22 号已订；9/4 Upper 37 号已订；其余周末与站上一致；新评价已加入详情（Koa W.，Dec 8，5★；TheDyrt 计数 37→38）。 2026-12-10 复查：7/24 Lower 90 号已订（现 1 位）；8/14 Upper 33、34、35 号已订（现 5 位）；8/21 Upper 19 号已订（现 5 位）；其余周末与站上一致。 2026-12-11 复查：8/7 Upper 29 号退订回补（现 2 位）；其余周末与站上一致。 2026-12-12 复查：9/11 首查 28 位（Lower 15、Upper 13）；其余周末与站上一致；Lower 84 号 ADA-only 不计。网页/官方路本轮无新评价；TheDyrt 38（Koa W. Dec 8 仍在列表）。 2026-12-13 复查：7/10 Lower 51 已订（现 Upper 34、44，Lower 81）；7/17 Upper 43 已订（现 Lower 87 号 1 位）；替补 7/31 现 Upper 33、34、35、44，Lower 67（站上无 7/31 块）；8/7 Lower 75 号退订回补（现 Upper 29、34，Lower 75）；9/11 Lower 75、90、94 已订（现 25 位）；Lower 84 号 ADA-only 不计。本轮无新评价；TheDyrt 38（Koa W. Dec 8 仍在列表）。 2026-12-14 复查：6/19 Lower 65 已订、订满，7/24 Lower 95 已订、订满（条目已删、记入 soldOutWeekends）；7/10 Lower 81 已订（现 Upper 34、44）；8/7 Lower 75 已订、Lower 95、107 回补（现 4 位）；8/14 Upper 42 已订（现 4 位）；9/11 现 21 位（Lower 48、95 与 Upper 19、22 已订，95 号于抽查补核期间实时被订）；Lower 84、86 号 ADA-only 不计。本轮无新评价；TheDyrt 38（Koa W. Dec 8 仍在列表）。 2026-12-15 复查：6/19 Lower 65 退订回补（条目已加回、移出 soldOutWeekends，抽查确认可订）；7/10 Lower 81 回补（现 3 位）；7/17 Upper 43 回补（现 2 位）；7/24 Lower 95 回补（条目已加回、移出 soldOutWeekends）；8/7 Lower 95、107 已订、78、81 回补（现 4 位）；8/21 Lower 103 回补（现 6 位）；Lower 84、86 均为 ADA-only 已抽查确认（今日初报 84 可订作废），9/11 现 21 位不变。本轮无新评价；TheDyrt 38（Koa W. Dec 8 仍在列表）。 2026-12-16 复查：替补 7/31 现 5 位（Lower 67、Upper 33、34、35、44；84 号 ADA-only 未列）；8/7 Lower 81 已订（现 3 位）；8/21 Lower 103 已订（现 5 位）；9/11 Lower 53 已订（现 20 位，84、86 均为 ADA-only 抽查确认）；8/28 现 10 位不变。本轮无新评价；TheDyrt 38（Koa W. Dec 8 仍在列表）。 2026-12-17 复查：13 周六与站上全一致；替补 7/31 现 5 位不变。本轮无新评价；TheDyrt 38（Koa W. Dec 8 仍在列表）。 2026-12-18 复查：9/4 Upper 30 号已订（现 33–35 三位）；其余与站上一致。本轮无新评价；TheDyrt 38（Koa W. Dec 8 仍在列表）。 2026-12-19 复查：13 周六不变；9/18 首查 33 位入站。本轮无新评价；TheDyrt 38。 2026-12-20 复查：7/17 Lower 87 已订（现仅 Upper 43）；9/18 现 29/28（较首查 34/33 少 5，未给清单、清单暂留待下轮逐号）；其余格不变。本轮无新评价；TheDyrt 38。 2026-12-21 复查：7/17 Upper 43 已订、现订满（条目删、记 soldOutWeekends）；9/11 现 20/18（Lower 66、79 已订）；9/18 现 28/27 完整清单定版。本轮无新评价。 2026-12-22 复查：仅 8/14 现 Upper 29、30、44（40 已订）；其余格不变。本轮无新评价。 2026-12-23 复查：8/28 现 11/9 清单按今日逐号改（84、86 ADA-only 未列）；9/11 现 19/17（Lower 106 已订）；9/18 现 27/26（Lower 53 已订）；其余格不变。本轮无新评价。 2026-12-24 复查：6/26 现 0 订满（soldOutWeekends 已有）；8/7 现 3/2（Lower 78 已订）；8/21 现 6（Lower 108 回补）；8/28 现 11/10 清单按今日逐号改；其余格不变。本轮无新评价。 2026-12-25 复查：仅 8/21 现 5（Upper 43 已订）；其余格不变。本轮无新评价。 2026-12-26 复查：14 格全不变；9/25 库存 57/55 明日首查。本轮无新评价。 2026-12-27 复查：9/25 首查 56/54 入站；8/7 现 Lower 95 Upper 34、9/18 清单更新。本轮无新评价。 2026-12-28 复查（原始/非 ADA）：6/19 1/1、6/26 0、7/3 0、7/10 2/2、7/17 0、7/24 1/1、7/31 6/5、8/7 1/1、8/14 3/3、8/21 5/5、8/28 11/10、9/4 3/3、9/11 19/17、9/18 23/22、9/25 57/55。本轮无新评价。 2026-12-28 第二遍：逐号清单已对齐入站（14 格；7/31 无条目、只记计数），more 占位已清。 2026-12-29 复查（原始/非 ADA）：6/19 1、6/26 0、7/3 0、7/10 3、7/17 0、7/24 1、7/31 6/5、8/7 1、8/14 3、8/21 5、8/28 12/11、9/4 3、9/11 19/17、9/18 22/21、9/25 52/50。清单逐号定版；禁 star。本轮无新评价。 2026-12-30 复查（原始/非 ADA）：6/19 1、6/26 0、7/3 0、7/10 3、7/17 0、7/24 1、7/31 6/5、8/7 1、8/14 3、8/21 5、8/28 10/9、9/4 3、9/11 19/17、9/18 21/20、9/25 51/49。清单逐号定版；禁 star。官方新公告：Marrowstone Point 因海岸洪水/高潮侵入临时关闭（Posted Dec 29, 2026，Ends Feb 1, 2027）。本轮无新评价。 2026-12-31 复查（原始/非 ADA）：6/19 1、6/26 0、7/3 0、7/10 3、7/17 0、7/24 1、7/31 5/4、8/7 1、8/14 3、8/21 4、8/28 10/9、9/4 3、9/11 18/16、9/18 21/20、9/25 50/48。7/31 L67、8/21 U42、9/11 L78、9/25 L92 被订走；清单逐号定版；禁 star。Marrowstone Point 临时关闭（Dec 29–Feb 1）不变、无提前重开。本轮无新评价。 2027-01-01 复查（原始/非 ADA）：6/19 1、6/26 2、7/3 0、7/10 3、7/17 0、7/24 1、7/31 5/4、8/7 1、8/14 3、8/21 4、8/28 10/9、9/4 3、9/11 18/16、9/18 21/20、9/25 49/48。6/26 回补 L63、L81（0→2，移出 soldOut）；9/25 ADA L86 被订走（非 ADA 不变）；清单逐号定版；禁 star。Marrowstone Point 临时关闭（Dec 29–Feb 1）不变。本轮无新评价。 2027-01-02 复查（原始/非 ADA）：6/19 1、6/26 2、7/3 0、7/10 3、7/17 0、7/24 1、7/31 5/4、8/7 1、8/14 3、8/21 3、8/28 10/9、9/4 2、9/11 17/15、9/18 21/20、9/25 48/47。8/21 U35、9/4 U35、9/11 U24、9/25 L52 被订走；清单逐号定版；禁 star。Marrowstone Point 关闭至 2027-02-01 不变。本轮无新评价。",
    soldOutWeekends: ["2027-07-03", "2027-07-17"],
  },
  {
    campId: 30,
    reason: "该周末订满，盯退订",
    checkNote: "2026-11-24 复查：9 个周末均有位；7/10 新有 Midway 30 号（退订位）；Northend 102 号（7/24）、71 号（8/14）新增，Midway 52 号（8/7）新增；2026-11-24 新增位未逐号核对接驳/ADA：Northend 102、Northend 71、Midway 52 号；2026-11-26 复查：活查可计位 6/19=16、7/3=1、7/10=1、7/17=2、7/24=3、8/7=3、8/14=2、8/21=14（站上 17、2、1、4、4、5、3、15；逐号清单待明日浏览器轮重抓）；Moran 另有第三环 Southend（1–17 号），仅 12 号曾有位、ADA-only $43 无接驳、不计；2026-11-27 本轮未查（浏览器会话中断），仍为 2026-11-26 数据；下轮优先补查；2026-11-30 8/28 现查：park 级 'No Available Sites'，未点 View more 复核，暂按订满记、待复核；2026-11-30 7 园复核：7/3、7/10、7/24 订满；7/17 仅剩 Northend 106/107 双营位（须同订、合计 $80）与 Mountain Lake 136（窄入口、垫位机动性差）；8/21 Northend 94 陡坡入口小心；逐号清单已按本次现查全量更新; 2026-12-01 复查：8/28 View more 核实——园级“No Available Sites”是错的：Midway 20 位 + Northend 24 位可订（Midway 32 号 $37 无接驳、非 ADA 已核实；51、65 号 $43、47/54B 号 $31 已核实，其余 Midway 位费率未逐位展开、按 $37 暂记；Northend 96 号 $43 已核实，其余费率未逐位展开、详情面板未渲染，按 $43 暂记）；Southend 仅 12 号、ADA-only 不计；8/28 已从订满名单移除并加条目; 2026-12-02 复查：8/28 Northend 费率分档已按 live 修正（$31：72、80；$37：86、87、90；$43：其余 19 位；72 号 walk-in，仅 2 顶帐篷），24 位与站上一致; 2026-12-03 复查（浏览器任务 A）：8/28 44→16（28 位已订）；其余周末与站上一致；7/3、7/10、7/24 仍订满（7/24 仅剩 Southend 12 号 ADA-only）；Southend 12 号 ADA-only 不计; 2026-12-04 复查 (浏览器任务 A)：7/10 非订满 (54B 号，已加条目并从 soldOutWeekends 移除)；7/17 费率修正 (107 号 $43->$37)；8/28 16->15 (87 号已订)；其余与站上一致；7/3、7/24 仍订满 (7/24 仅剩 Southend 12 号 ADA-only)；Southend 12 号 ADA-only 不计 2026-12-05 复查：7/17 新订满（Southend 与 Mountain Lake 仅周六有位、周日无位，条目已删、记入 soldOutWeekends）；7/24 环路显示 Southend 有位（位号未逐个核对、可能仅 ADA 位），订满标记暂保留、下轮逐号核对；7/3 订满；9/4 首查 30 位（Midway 13、Northend 16，Southend 12 号 ADA-only 未列；18/19 号双营位需同订）；9/11、9/18、9/25 搜索显示各环有位、窗口未开，待放号后现查；7/31 Northend 有位（替补周末、无条目）。 2026-12-06 复查：7/17 新出 Mountain Lake 136 号（无接驳 $43，退订回补；条目已加、7/17 已从 soldOutWeekends 移除；Southend 仅 12 号 ADA-only）；7/24 仅剩 Southend 12 号 ADA-only（订满保留）；9/4 29→27 位（Midway 18、19 号双营位已订）；6/26 本轮环路筛查显示订满，与 12-05“Midway、Northend、Southend 有位”及站上条目矛盾（疑为本轮 6/26 单日筛查误差），条目未删、下轮针对性复核 6/26；7/3 订满；9/11 搜索有位仅为投影（窗口 12-11 开）。 2026-12-07 复查：与站上一致，无变化。 2026-12-08 复查：6/26 Midway 38 号已订；8/28 Midway 64、65 号已订；石塔仍无完工/延期新公告，“预计 12 月中完工”为最新官方口径，若 12-15 前后仍无更新即记逾期。 2026-12-09 复查：7/10 已订满（Midway 54B 已订，条目已删并记入 soldOutWeekends）；7/24 Midway 39 号退订回补（条目已加并移出 soldOutWeekends）；6/19 Midway 31 号已订；8/28 Northend 104 号已订；石塔仍无完工/延期新公告，“预计 12 月中完工”为最新官方口径，若 12-15 前后仍无更新即记逾期。 2026-12-10 复查：8/28 Northend 111、114 号已订（现 10 位）；其余周末与站上一致；石塔仍无完工/延期新公告，“预计 12 月中完工”为最新官方口径，若 12-15 前后仍无更新即记逾期。 2026-12-11 复查：8/14 新订满（Midway 54B 号已订，条目已删并记入 soldOutWeekends）；8/21 Midway 54B 号已订（现 2 位）；8/28 Northend 108 号已订（现 9 位）；石塔仍无完工/延期新公告，“预计 12 月中完工”为最新官方口径，若 12-15 前后仍无更新即记逾期。 2026-12-12 复查：9/11 首查 41 位（Southend 11、Midway 21、Northend 18、Mountain Lake 136；Southend 12 号 ADA-only 未列）；其余周末与站上一致；石塔预计 12 月中完工、无新公告，逾期触发约 12-15。网页/官方路本轮无新评价；TheDyrt Midway 15、South End 9。 2026-12-13 复查：替补 7/31 Midway 51、64、Northend 108（3 位，站上无 7/31 块）；8/7 Midway 38 号退订回补（现 38、47 号）；8/28 Midway 54B 已订（现 8 位）；9/4 Northend 114 已订（现 26 位）；9/11 Southend 11、Northend 78、114 已订，Northend 73、115 回补（现 40 位）；石塔预计 12 月中完工、无新公告，逾期触发约 12-15。本轮无新评价；TheDyrt Midway 15、South End 9。 2026-12-14 复查：7/17 Mountain Lake 136 已订、订满（条目已删、记入 soldOutWeekends，仅 Southend 12 号 ADA-only）；9/11 现 39 位（Mountain Lake 136、Northend 73、115 已订，Northend 78、114 回补）；石塔仍无完工公告（最新官方 11-23 预计 12 月中），12-15 明日逾期触发。本轮无新评价；TheDyrt Midway 15、South End 9。 2026-12-15 复查：6/26 Northend 89、Midway 60 已订（现 4 位）；8/14 Midway 31 退订回补（条目已加回、移出 soldOutWeekends）；8/28 Midway 47 已订（现 7 位）；9/4 Northend 94、106、107 已订（现 23 位）；石塔已重开（WA 警示 Dec 09 版，仅 Observation Room 仍关，逾期触发解除），Cascade Lake 藻华 Dec 11 通知在列，详情已更新。本轮无新评价；TheDyrt Midway 15、South End 9。 2026-12-16 复查：8/14 Midway 31 已订、该周末订满（条目已删、记入 soldOutWeekends）；9/4 现 22 位（37、64、66 已订，39、57 回补）；石塔已重开维持，Cascade Lake 藻华 Dec 11 在列。本轮无新评价；TheDyrt Midway 15、South End 9。 2026-12-17 复查：7/17 Mountain Lake 136 回补（条目已加回、移出 soldOutWeekends）；8/14 仍订满；石塔已重开维持，Cascade Lake 藻华 Dec 11 在列。本轮无新评价；TheDyrt Midway 15、South End 9。 2026-12-18 复查：7/10 Southend 10 号退订回补（条目已加、移出 soldOutWeekends）；7/17 Mountain Lake 136 已订、现订满（条目已删、记入 soldOutWeekends）；8/14 仍订满；石塔已重开维持，藻华在列。本轮无新评价；TheDyrt Midway 15、South End 9。 2026-12-19 复查：8/28 Northend 76 已订（现 6 位）；9/18 首查 19 位入站；石塔/藻华维持。本轮无新评价；TheDyrt Midway 15、South 9。 2026-12-20 复查：14 周六计数不变。本轮无新评价；TheDyrt Midway 15、South 9；石塔/藻华维持。 2026-12-21 复查：7/10 Southend 10 已订、现订满（条目删、记 soldOutWeekends）；8/28 现 6/5（Northend 96 已订）。本轮无新评价；石塔/藻华维持。 2026-12-22 复查：14 格全不变。本轮无新评价；石塔/藻华维持。 2026-12-23 复查：仅 8/21 现 2/1（Midway 64 已订）；其余格不变。本轮无新评价；石塔/藻华维持。 2026-12-24 复查：仅 8/21 现 3/2（Midway 64 回补）；其余格不变；新博客 Dec 23 清单文涉本园（非评价）。本轮无新评价。 2026-12-25 复查：14 格全不变。本轮无新评价。 2026-12-26 复查：6/19 现 2（54B 已订）；6/26 现 3（65 已订）；7/17 Mountain Lake 136 回补（条目加回、移出 soldOutWeekends）；7/24 现 3/2（38 回补）；9/4 现 22/21 清单逐号改；9/25 库存 21/20 明日首查。本轮无新评价。 2026-12-27 复查：9/25 首查 24/23 入站；6/19 Northend 96、6/26 Midway 53 已订。本轮无新评价。 2026-12-28 复查（原始/非 ADA）：6/19 1/1、6/26 2/2、7/3 0、7/10 0、7/17 2/1、7/24 3/2、7/31 2/2、8/7 2/2、8/14 0、8/21 3/2、8/28 5/5、9/4 22/21、9/11 40/39、9/18 20/19、9/25 21/20。本轮无新评价。 2026-12-28 第二遍：逐号清单已对齐入站（14 格；7/31 无条目、只记计数），more 占位已清。 2026-12-29 复查（原始/非 ADA）：6/19 1、6/26 2、7/3 0、7/10 0、7/17 2/1、7/24 3/2、7/31 2、8/7 2、8/14 0、8/21 3/2、8/28 3、9/4 21/20、9/11 40/39、9/18 20/19、9/25 20/19。清单逐号定版。本轮无新评价。 2026-12-30 复查（原始/非 ADA）：6/19 1、6/26 1、7/3 0、7/10 0、7/17 2/1、7/24 3/2、7/31 1、8/7 2、8/14 0、8/21 3/2、8/28 2、9/4 20/19、9/11 40/39、9/18 20/19、9/25 19/18。清单逐号定版（Southend 12 号 ADA-only 显式标*）。本轮无新评价。 2026-12-31 复查（原始/非 ADA）：6/19 1、6/26 1、7/3 0、7/10 0、7/17 0、7/24 1/0、7/31 1、8/7 2、8/14 0、8/21 3/2、8/28 2、9/4 19、9/11 40/39、9/18 20/19、9/25 19/18。7/17 Mtn136 与 ADA S12 均被订走归零、7/24 Mid38、39 被订走仅剩 ADA S12，两周六新订满删格记 soldOut；9/4 的 S12 被订走；清单逐号定版。本轮无新评价。 2027-01-01 复查（原始/非 ADA）：6/19 1、6/26 1、7/3 0、7/10 0、7/17 0、7/24 1/0、7/31 0、8/7 1、8/14 0、8/21 3/2、8/28 2、9/4 19、9/11 40/39、9/18 20/19、9/25 19/18。7/31 N108 被订走归零（替补周末只记计数）、8/7 Mid47 被订走（剩 Mid38）；清单逐号定版。本轮无新评价。 2027-01-02 复查（原始/非 ADA）：6/19 1、6/26 1、7/3 0、7/10 0、7/17 0、7/24 1/0、7/31 0、8/7 2、8/14 0、8/21 3/2、8/28 0、9/4 18、9/11 40/39、9/18 38/37、9/25 38/37。8/7 回补 Mid47（退订）；8/28 Mid36、N109 被订走（新订满记 soldOut）；9/4 N102 被订走；9/18 Mid37 被订走、北营地整环 19 位（N76、78、87-89、92、94-96、100、102、104、106-109、111、114、118）今日新出，9/25 同上北营地 19 位新出——昨日清单整环缺席、今日两次现查一致，疑系统新放/季期更新，照实入站；清单逐号定版。本轮无新评价。",
    soldOutWeekends: ["2027-07-03", "2027-08-14", "2027-07-10", "2027-07-17", "2027-07-24", "2027-08-28"],
  },
  {
    campId: 1,
    reason: "该周末订满，盯退订",
    checkNote: "2026-11-24 复查：除 7/3 外 8 个周末均有位；7/3 订满；Forest 59、61、63 号（7/24）已核实真新增（水电 $51），Forest 31、32 号为 ADA 位不计；Quarry 338 号（7/10、7/24、8/7、8/14、8/21）与 361 号（7/24）现查日历格未出现、疑为 ADA 位，保留待核；2026-11-24 新增位未逐号核对接驳/ADA：Lower Loop A 83、84、143 号；2026-11-26 复查：活查可计位 6/19=16、7/17=16、7/24=18、8/7=39、8/21=53（站上 16、18、17、43、48）；6/19 Quarry Pond 306、308 号逐号核实水电 $46，其余 14 位费率 $46 为沿用值、未逐号核实；逐号清单待明日浏览器轮重抓（本轮浏览器会话压缩丢失清单）；2026-11-27 复查：6/19 活查仅余 Quarry Pond 306 号 1 位（11-26 为 16 位），骤降无环路解释、条目暂不动，已请浏览器重查 6/19（park 级加载、点 View more、核 Quarry Pond/Forest/Lower A/B 各环）；7/3 的 'No Available Sites' 未点 View more 复核，暂按订满记、待复核；逐号清单待下轮重抓；2026-11-30 8/28 现查：35 位可订（Forest 水电 14、Lower A 227、Lower B 6、Quarry 水电 14），10 号已测到复核页；双位 35/36、204/206 须同订；2026-11-30 骗子桥 6/19 逐环重查：仅剩 Quarry Pond 306、308、310（$46 水电）、343（$37 无接驳），Forest/Lower A/Lower B 均 Non-Reservable；11-26 条目里的 309、311、315、320、323、328、329、334、337、340、342 号为 Restrictions 位、不允许 RV/Trailer，已删除；7/3 View more 核实真订满、无隐藏位; 2026-12-03 复查（浏览器任务 A，全量重抓）：6/19 不变（4 位）；6/26 33→18、7/10 15→7、7/17 18→5（Lower A 83 号实为 $51 水电、与 84 号双位）、7/24 17→8、8/7 43→28、8/14 37→24、8/21 48→26、8/28 35→54（新增 28 位）；7/3 仍订满；Forest 31、32、Quarry 338、Lower A 89、Lower B 209、218 号 ADA-only 不计；双位 326/327、35/36、83/84、86/87 须同订; 2026-12-04 复查 (浏览器任务 A，全量重抓)：6/26 18->17 (305 已订)、8/7 28->26 (333、336 已订)、8/14 24->23 (305 已订)、8/28 54->53 (73 已订)；其余与站上一致；7/3 仍订满；Forest 31、32、Quarry 338、Lower A 89、Lower B 209、218 号 ADA-only 不计；双位 326/327、35/36、83/84、86/87 须同订 2026-12-05 复查：6/19 新出 Lower B 218 号（无接驳 $37；209 号 ADA-only 未列）；9/4 首查 108 位（Forest 32、Lower A 12、Lower B 39、Quarry Pond 24；Bowman Bay 无位）；9/11、9/18、9/25 搜索显示各环有位、窗口未开（9/11→12-11），待放号后现查；7/31 四环均有位（替补周末、无条目）。 2026-12-06 复查：9/4 108→92 位（Forest 10、38、42、43、64、65 号、Lower A 89 号、Lower B 179、183、184、186、194、195、199 号已订，11 号行已删；209 号 ADA-only 未列）；7/3 仍订满；9/11 加购车探针证实：9/11 到达点 Reserve 后系统弹“Cannot Reserve”（须等 12-11 23:00 GMT+8），搜索有位仅为放号前投影、不可订。 2026-12-07 复查：9/4 92–84 位（Forest 31、32、61 号、Lower B 165、172、192、218 号、Quarry Pond 338 号已订）；6/19 Lower B 218 号已订；7/24 Quarry Pond 357 号已订；8/14 Quarry Pond 358、359 号已订；8/21 Quarry Pond 314、354、358 号已订；8/28 Forest 25、75、78 号、Lower B 178 号、Quarry Pond 339 号已订；6/26 计划目标 Quarry Pond 302 号仍未出现（站上与现查一致均无此位，待用户定）。 2026-12-08 复查：7/17 Lower A 83 号已订；8/28 Forest 10、11、27、76 号已订；9/4 Forest 61 号退订回补、62 号、Lower B 171、177、178 号已订；6/26 计划目标 Quarry Pond 302 号仍未出现（站上与现查一致均无此位，待用户定）。 2026-12-09 复查：6/19 Quarry Pond 308 号已订（现 3 位）；7/24 Quarry Pond 343 号已订、Bowman Bay 284、285 号新出（接驳/费率按园内样例、未逐号核对）；8/28 Forest 68 号已订；9/4 Forest 21、25、35、36 号已订；6/26 计划目标 Quarry Pond 302 号仍未出现（站上与现查一致均无此位，待用户定）。 2026-12-10 复查：6/19 Lower B 152、153 号退订回补（现 5 位，接驳/费率按环路样例、未逐号核对）；7/17 Quarry 302 号已订（现 3 位）；7/24 Bowman Bay 284、285 号已订（现 6 位）；8/28 Forest 1 号已订（现 42 位）；9/4 Lower A 107、Lower B 215、216 号已订（现 74 位）；6/26 计划目标 Quarry 302 号仍未出现，但 302 号已出现于 8/7、8/21、8/28、9/4 及替补 7/31（只列不订）；Bowman Bay 本轮 11 个周六全部 0 位。 2026-12-11 复查：6/19 Lower B 152、153 号已订（现 3 位）；7/24 Forest 59、63 号已订（现 4 位）；8/14 Quarry Pond 318 号已订（现 20 位）；8/21 Quarry Pond 316 号已订（现 22 位）；9/4 不变（74 位）；Quarry Pond 302 号仍未出现于 6/26 计划目标（只列不订）；Bowman Bay 本轮 11 个周六全部 0 位。 2026-12-12 复查：9/11 窗口已开、首查 199 位（Forest 56、Quarry 36、Bowman Bay 4、Lower A 43、Lower B 60；结算页已验证可订）；6/19 Quarry 343、7/17 Quarry 304、8/14 Quarry 303、8/21 Quarry 317、9/4 Forest 76 已订；8/7 Quarry 354、Forest 41 已订、Quarry 339 退订回补（现 25 位）；Quarry 302 仍 7/31、8/7、8/21、8/28、9/4、9/11 有位，6/26 计划目标仍未出现。网页/官方路本轮无新评价；TheDyrt 114。 2026-12-13 复查：7/24 Forest 61 已订（现 3 位）；8/7 Lower A 86、87 双营位已订（现 23 位）；9/4 Lower B 149、157、213、217、219–221、223、225 已订（现 64 位）；9/11 现 195 位（Forest 56、Quarry 36、Bowman Bay 4、Lower A 39、Lower B 60，逐号已更新）；Quarry 302 仍 7/31、8/7、8/21、8/28、9/4、9/11 有位，6/26 计划目标仍未出现。本轮无新评价；TheDyrt 114。 2026-12-14 复查：7/10 Quarry 306 已订（现 6 位）；7/17 Quarry 321 已订（现 303 号 1 位）；7/24 Forest 61 退订回补（现 4 位）；8/7 Lower A 86、87 回补（现 25 位）；9/4 Lower A 92、140、Lower B 200 已订（现 61 位）；9/11 现 194 位、逐号清单已按今日现查更新（Lower A 含 80、94、128–136、138、139、226、229，抽查补核确认今日清单为准、12-13 清单作废）；Quarry 302 仍 7/31、8/7、8/21、8/28、9/4、9/11 有位，6/26 计划目标仍未出现。本轮无新评价；TheDyrt 114。 2026-12-15 复查：6/26 Quarry 304 已订（现 16 位）；7/24 Forest 61 已订（现 3 位）；8/7 Lower A 81 已订（现 24 位）；8/14 Quarry 313 已订（现 18 位，抽查补核清单为准）；8/21 Forest 35、36 与 Quarry 336 已订（现 18 位，抽查补核）；9/4 现 54 位（Forest 5、6、Lower B 155、162、169、202 已订，Lower A 逐号以抽查补核为准 81、83、86、87、92、94、107）；9/11 Bowman 275 已订，抽查计数现 193 位（Forest 56、Lower A 39、Lower B 60、Bowman 2、Quarry 36），站上清单 194 位、Lower B 差 1 位待下轮逐号核。本轮无新评价；TheDyrt 114。 2026-12-16 复查：8/7 Quarry 303、305、306 已订（现 21 位）；8/28 现 41 位（Forest 清单以站上为准，今日初报号作废、抽查确认）；9/4 现 53 位（Lower A 清单更正为 85、88、97、101、144、145，站上旧清单 81、83、86、87、92、94、107 作废，抽查确认）；9/11 定版现 192 位（Forest 55、Lower B 156、173 已订，Lower B 182 回补，抽查逐环清单为准，昨日差 1 位结案）。本轮无新评价；TheDyrt 114。 2026-12-17 复查：6/19 现 0 位（原始 2 全 ADA-only，条目已删、记入 soldOutWeekends）；8/14 现 15 位（Quarry 326、327、354 已订）；其余周末与站上一致。本轮无新评价；TheDyrt 114。 2026-12-18 复查：6/26 现 14 位（Quarry 343、349 已订）；8/14 现 14 位（339 已订）；8/21 现 17 位（312 已订）；9/4 现 51 位（Forest 40、Lower B 214 已订，Quarry 343 在列）；9/11 现查 190 位（站上清单 191 号与现查逐号大体一致、差 1 待下轮定版）；6/19 仍订满。本轮无新评价；TheDyrt 114。 2026-12-19 复查：8/7 Quarry 302、331 已订（现 19 位）；9/4 Forest 47、48 已订（现 49 位）；9/11 Forest 26、Lower B 197 已订（现 189 位，昨日差 1 定版）；9/18 首查 226 位入站；7/24 现 3 位不变。本轮无新评价；TheDyrt 114。 2026-12-20 复查：6/26 Quarry 317 已订（现 17/13）；8/21 Quarry 302 已订、338 回补（现 21/16）；8/28 现 46/40（Quarry 335、353 已订、338 回补，Forest 31、32 与 Lower A 89、Lower B 209、218 为 ADA-only 未列）；9/4 现 46/42（Forest 52、53、61、68、Lower A 88、Lower B 159、160 已订，Quarry 338 回补，Forest 32、Lower B 209、218 为 ADA-only 未列）；9/11 现 195/190（+1，未给全清单、清单暂留待下轮逐号）；9/18 现 226/220（Bowman 276、277 已订，余差待逐号）。本轮无新评价；TheDyrt 114。 2026-12-21 复查：6/26 现 15/11（Quarry 314、316 已订）；8/14 现 17/13（Quarry 322 已订）；8/21 现 20/15（Quarry 326、327 已订、354 回补）；9/11 现 195/190 完整清单定版（Forest 59 已订）；9/18 现 225/219 完整清单定版（Bowman 275 已订）。本轮无新评价。 2026-12-22 复查：7/10 Quarry 312 已订；8/21 现 23/18（Forest 58、74、Quarry 333 回补）；8/28 现 46/41（Lower A 89 入清单、Quarry 338 ADA-only 剔除）；9/4 现 43/39 清单定版；9/11 现 194/187、9/18 现 225/218（清单暂留待逐号）。本轮无新评价。 2026-12-23 复查：6/26 现 13/9（Quarry 313、336 已订）；7/10 现 8/5 清单不变；8/7 现 21/18（Quarry 349 已订）；8/21 现 22/17（Forest 58、74 已订、Lower A 81 回补）；8/28 现 47/41 清单已改；9/4 现 42/38 清单按今日逐号改；9/11 现 194、9/18 现 223/217（清单暂留待逐号）。本轮无新评价。 2026-12-24 复查：7/10 现 6/3（Quarry 310、325 已订）；8/7 现 20/17（Quarry 350 已订）；8/21 现 23/18（Forest 40 回补）；8/28 现 46/40、9/4 现 40/36 清单按今日逐号改；9/11 现 191/186、9/18 现 222/216（清单暂留待逐号）。新博客 2 篇 Dec 23（非评价，入站待裁）。本轮无新评价。 2026-12-25 复查：6/26 现 12/8（Quarry 325 已订）；7/31 现 11/7（替补周末无条目）；8/14 现 14/11 清单已改；9/4 现 39/34（Forest/Lower A 清单已改）；9/11 现 190/185、9/18 现 223/217 完整清单逐号定版（Bowman 9/11 现 276、289，9/18 无位）；新指南 rv-guy Dec 24 单园+四园总指南（非评价，入站待裁）。本轮无新评价。 2026-12-26 复查：8/14 现 13/9、8/21 现 19/14、8/28 现 45/39、9/4 现 36/32、9/11 现 188/183 清单逐号改；9/18 现 223/217 不变；9/25 页面提示 Dec 26 23:00（北京时间）起可订、库存 236/230，明日首查入站。本轮无新评价。 2026-12-27 复查：9/25 首查 233/227 入站；8/14–9/18 多格清单逐号更新。本轮无新评价。 2026-12-28 复查（原始/非 ADA）：6/19 1/0、6/26 10/6、7/3 0、7/10 4/1、7/17 2/1、7/24 5/2、7/31 10/6、8/7 18/15、8/14 8/4、8/21 18/13、8/28 43/37、9/4 37/33、9/11 187/182、9/18 217/211、9/25 231/225。6/26–9/4、9/25 清单逐号定版，9/11/9/18 清单暂留。本轮无新评价。 2026-12-29 复查（原始/非 ADA）：6/19 1/0、6/26 9/5、7/3 0、7/10 4/1、7/17 2/1、7/24 4/1、7/31 9/5、8/7 18/15、8/14 9/6、8/21 17/12、8/28 40/34、9/4 34/30、9/11 181/176、9/18 213/207、9/25 226/220。清单逐号定版；Lower A 90、91 号 9/18 确认不可订。本轮无新评价。 2026-12-30 复查（原始/非 ADA）：6/19 1/0、6/26 4/0、7/3 0、7/10 3/0、7/17 2/1、7/24 4/1、7/31 9/5、8/7 14/11、8/14 9/6、8/21 17/12、8/28 41/35、9/4 30/26、9/11 186/181、9/18 217/211、9/25 230/224。清单逐号定版；6/26、7/10 非 ADA 位订满（仅 ADA）；8/28 起 QP 清单口径纠正（昨日误列主持位 QP301 与 Van-only 位、漏列真 RV 位，今日按 RV≤20' 重列，非一夜订满/回补）；Lower A 90 主持位、91 号 9/18 确认不可订。本轮无新评价。 2026-12-31 复查（原始/非 ADA）：6/19 1/0、6/26 4/0、7/3 0、7/10 3/0、7/17 2/1、7/24 4/1、7/31 9/5、8/7 14/11、8/14 6/3、8/21 17/12、8/28 39/33、9/4 28/24、9/11 186/181、9/18 217/211、9/25 227/221。清单逐号定版；8/14 QP310、312、359，8/28 F12、56，9/4 F13、LA101，9/25 LA139、LB191、QP322 被订走；无回补。本轮无新评价。 2027-01-01 复查（原始/非 ADA）：6/19 1/0、6/26 4/0、7/3 0、7/10 3/0、7/17 2/1、7/24 4/1、7/31 8/4、8/7 14/11、8/14 5/2、8/21 12/7、8/28 37/31、9/4 27/23、9/11 180/175、9/18 217/211、9/25 227/221。清单逐号定版；7/31 F28，8/14 F1，8/21 QP319、321、322、324、325，8/28 QP313、331，9/4 F23，9/11 F9、LB178、179、184、186、203 被订走；无回补。本轮无新评价。 2027-01-02 复查（原始/非 ADA）：6/19 1/0、6/26 4/0、7/3 0、7/10 3/0、7/17 2/1、7/24 3/0、7/31 8/4、8/7 10/7、8/14 3/0、8/21 6/3、8/28 35/29、9/4 24/20、9/11 176/171、9/18 215/209、9/25 225/219。清单逐号定版；7/24 F58、8/14 QP321 与 358 被订走（两周六非 ADA 订满、仅剩 ADA，记 soldOut），8/7 QP304、308、312、357，8/21 QP304、306、313、331（另 ADA F32、LB218 没了），8/28 F43、QP343，9/4 LA85、LA97、QP361，9/11 F12、F52、F53、LA130，9/18 LA226、LB188，9/25 LA117、BB281 被订走；无回补。本轮无新评价。",
    soldOutWeekends: ["2027-07-03", "2027-06-19", "2027-06-26", "2027-07-10", "2027-07-24", "2027-08-14"],
  },
  {
    campId: 5,
    reason: "华盛顿州立公园 9 个月窗口已开，在盯盘范围",
    checkNote: "2026-11-25 复查：7/3 新有位（北营地 188 号，无接驳 $37，唯一可计位；南营地仍订满）；6/19 130 号为用户已订单（IWWA27-3600548B1），站上保留显示，新增 138、188 号；6/26 新增 115、138、188 号；7/10 减 186 号、新增 115、188 号；7/17 106 号为用户已订单（IWWA27-3600662B1），站上保留显示，新增 115、138 号；7/24 新增 115、138、181 号；8/7、8/14、8/21 各新增 115、138、188 号；8/21 192 号仍被订走；139 号 star（6/19、7/17、8/21）保持不动；南营地 8/14、8/21 本轮未复核；自 11-22 被订走 North 108/112（6/26）、145（7/24）；2026-11-26 复查：活查可计位 6/19=25（北 7＋南 18）、6/26 北 6（南仍满）、7/10=53（北 44＋南 9）、7/17=25（北 19＋南 6）、7/24=40（北 38＋南 2）、8/7=65（北 36＋南 29）、8/14=91（北 59＋南 32）、8/21=136（北 61＋南 75）；北营地水电位 6/19：139、150；7/10：178；7/17：109、139、184、196；8/7：116、189；8/14：101、104、130、141、154、182、184、187、192；8/21：101、106、109、113、120、139、141、144、189、194、196（8/7、8/14、8/21 站上星位与活查一致）；150 号（6/19）与 178 号（7/10）已证实为北营地水电位、已改标 ⭐（费率按北营地水电标准位 $46，订位页核对）；逐号清单待明日浏览器轮重抓；2026-11-27 复查：178 号（7/10）费率核实为 $51 水电（站上原 $46 已改）；150 号（6/19）$46 水电、139 号 $46 水电已核实；8/28 窗口已于 2026-11-28 07:00 PT 开放（North 101 号 $46 水电已验证可订，未下单），8/28 条目待 11-28 轮补加；逐号清单待下轮重抓；2026-11-30 8/28 现查：仅北营地有位，共 79 位；水电 28 位全为 ⭐（$51×15、$46×12、$41×1，含 150、178 号），101 号已测到复核页；南营地未出现（11-28 轮待补加条目已补）; 2026-12-02 复查（两次浏览器轮交叉核验）：6/26、7/3 北营地全部订满（6/26 南营地亦满），两周末条目已删、记入 soldOutWeekends；7/17 新出 128 号水电位（$51 Popular，已核验；该周末已订 106 号，只记录、不自动订）；8/14 删 104 号、8/21 删 101/120/194/196 号、8/28 删 176 号；8/28 水电位 28→27；102、115、138、149、188 号在 6/26、7/3、7/17、8/14、8/21、8/28 六个已核验日期均显示 Restrictions（不可订），已从这六个周末的条目中剔除；7/10、7/24、8/7 的同号位与全量清单待下轮核查；8/21 核验报告称 56 位、列出 54 位（差 2 位未列明）；北营地共 95 位（101–197，146、161 号无北营地条目）；7/31 替补周末：北营地无水电位、标准位有位（12-02 复查）; 2026-12-03 复查（浏览器任务 A，全量重抓）：6/26、7/3 非订满（115、188 号；188 号，北营地），条目已加、已从 soldOutWeekends 移除；7/10 46→38、7/24 40→37、8/7 38→31、8/21 54→53（早前“56 位”未复现）、8/28 75→78；6/19 北营地 5→6（另 130 号已订保留）、7/17 北营地 18→17（另 106 号已订保留）；南营地 RV/20ft 搜 0 位（帐篷位、不可订 RV）：6/19、7/17、8/14、8/28 南营地行已删，7/10、7/24、8/7、8/21 南营地行本轮未复核、暂留；102、149 号 ADA-only（会话中由 Restrictions 转可订、系 ADA 预订取消），已从各周末条目剔除；115、138、188 号本轮现查有位、已加回（此前 Restrictions 误判）；计划周末新水电位 0，本轮无新 ⭐; 2026-12-04 复查 (浏览器任务 A，全量重抓)：6/19 北营地 6->4 (188、197 已订，另 130 号已订保留)、6/26 2->1 (188 已订)；7/10、7/24、8/7、8/21 南营地行已删 (南营地 RV/20ft 搜 0 位，帐篷位不可订 RV)；8/14 费率修正 (145 号 $37->$31、151/153 号 $31->$37)；7/17 与站上一致 (另 106 号已订保留)；计划周末新水电位 0，本轮无新星；102、149 号 ADA-only 不计 2026-12-05 复查：北营地 6/19–9/25 每周六均有位；7/3 北营地现 102、149、188 号（无水电位，已补 102、149 号），7/10 北营地 40 位、水电仅 178 号（与站上一致，已补 102、149 号）；南营地 7/3、7/10 RV 0 位（针对性复查已确认：229/230/248 号是米勒西尔瓦尼亚的号、南营地无 200 号段，南营地行继续不列）；9/4 首查北营地 63 位（101 号水电 $46 已核、⭐；其余水电子集未隔离，订前逐号核对接驳）；9/11、9/18、9/25 搜索显示北营地有位、窗口未开，待放号后现查；7/31 北营地有位（替补周末、无条目）。 2026-12-06 复查：6/19 175 号已订（北营地现 138、139、150 号，102、149 号 ADA-only）；7/3 102、149 号行已删（两号 ADA-only 两次核实）；7/10 大标准行已剔 102、149 号；7/17 128 号已订（水电位现 109、139、184、196 号）；9/4 63→58 位（103、104、141 号已订，102、149 号 ADA-only 未列；水电子集已核 101、106、120、139、150、152、156、180、189、194 号共 10 位，行已按接驳分拆）；9/11、9/18、9/25 北营地 40 位全有、仅搜索投影（窗口 12-11 开）；本轮计划周末新水电位 0，无新星。 2026-12-07 复查：7/10 112、114 号已订；7/24 107、163 号已订；8/28 水电位 196 号已订（水电子集现 26 位）；9/4 水电位 139 号已订（水电子集现 9 位，行已剏 139 号）；本轮计划周末新水电位 0，无新星。 2026-12-08 复查：7/17 134、136 号已订（非水电）；水电子集与站上一致：7/17 仍 109、139、184、196 号、8/28 仍 26 位、9/4 仍 9 位；本轮计划周末新水电位 0，无新星。索引冲突待下轮专验：12-08 过滤器返回的 35 位水电集排除 133、178 号（与 12-07 过滤读数不符），本轮未动星行（两位仍保留可订）。 2026-12-09 复查：133、178 号确认为北营地水电位（详情页“Electrical Water Hook-up”、30/50A、$51；133 仅 8/28 可订、178 仅 7/10 与 8/28 可订），站上早已标星、与现查一致，无新星；水电子集：7/10 仍 178 号、7/17 仍 109、139、184、196 号、8/28 仍 26 位、9/4 106、180 号已订（现 7 位）；8/21 139 号已订；本轮计划周末新水电位 0、无新星。 2026-12-10 复查：8/7 148 号已订（现 25 位）；9/4 152、153 号已订（现 52 位）；水电位：8/7 现 116、189 号；7/10 仍仅 178 号、7/17 仍 109、139、184、196 号、8/28 仍 26 位（含已标星 133、178）；本轮计划周末新水电位 0、无新星。 2026-12-11 复查：7/17 181 号已订（现 13 位）；8/14 173 号已订（现 53 位）；水电位：6/19 现 139、150 号、7/10 仍仅 178 号、7/17 现 109、139、184、196 号、8/14 仅 184 号、8/21 仅 109 号、8/28 现 109、133、139、150、178、184 号、9/4 仅 150 号；9/11 搜索显示水电位 109、139、196 号（窗口未开、待结算页验证）；本轮计划周末新水电位 0、无新星。 2026-12-12 复查：7/3 188 已订、北营地订满（条目已删、记入 soldOutWeekends）；6/19 138 已订（现 139、150 水电位，另 130 已订）；7/10 178 水电位已订（现无水电位）；7/24 140 退订回补（现 35 位）；水电位全筛选复核：8/7 116、189，8/14 130、141、154、182、184、187、192，8/21 109、113、141、144、189，9/4 101、120、150、156、189、194 均与站上标星一致；8/28 筛选现 25 位、120 号未出现（站上标星 26 位含 120、总数 77 不变，下轮逐号核对 120）；9/11 首查 70 位、水电位 19 位已标星（101、103、104、106、109、111、113、118、120、126、135、139、141、144、156、182、189、194、196；非计划周末只列不订；无接驳 51 位未逐号列）；本轮计划周末新水电位 0、无新星。网页/官方路本轮无新评价；TheDyrt 51。 2026-12-13 复查：7/17 171 号已订（现 12 位，水电 109、139、184、196）；8/28 120 号逐号核对确认不可订（不在水电 25 位、也不在总数 76 位内，标星已去掉 120；173、177 已订，167、198 退订回补，现水电 25、总数 76）；9/11 现 68 位，水电 18 位标星（126 已订）、无接驳 50 位逐号已补齐；水电逐周末复核：6/19 139、150，7/17 109、139、184、196，8/7 116、189，8/14 130、141、154、182、184、187、192，8/21 109、113、141、144、189，9/4 101、120、150、156、189、194；本轮计划周末新水电位 0、无新星。本轮无新评价；TheDyrt 51。 2026-12-14 复查：7/10 162 号已订（现 32 位，无水电位）；8/28 水电 128 号已订（现水电 24、总数 75）；9/4 水电 156、189 与无接驳 183、185 已订（现水电 101、120、150、194，总数 48，抽查补核确认）；水电逐周末复核：6/19 139、150，7/17 109、139、184、196，8/7 116、189，8/14 130、141、154、182、184、187、192，8/21 109、113、141、144、189，9/11 18 位不变；本轮计划周末新水电位 0、无新星。本轮无新评价；TheDyrt 51。 2026-12-15 复查：7/17 无接驳 115、140 已订（现 10 位 + 已订 106，水电 109、139、184、196 不变）；9/4 145 已订（现 47 位，水电 101、120、150、194，抽查补核清单为准）；9/11 水电 182 已订（现水电 17、总数 67，抽查补核）；水电逐周末复核其余不变，计划周末新水电位 0、无新星。本轮无新评价；TheDyrt 51。 2026-12-16 复查：8/28 水电 113、116 已订（现水电 22 位，抽查确认不可订；总数现 72 位，逐号清单 71 位差 1 待下轮逐号）；水电逐周末复核其余不变，计划周末新水电位 0、无新星。本轮无新评价；TheDyrt 51。 2026-12-17 复查：7/24 173 号已订（现 34 位）；8/28 水电 152 号已订（现水电 21 位，总数 72、逐号清单 71 差 1 仍未解，1 个可订资源无 List 号）；9/11 水电 118 号已订（现水电 16 位）；9/4 水电 101、120、150、194 不变；水电逐周末复核其余不变，计划周末新水电位 0、无新星。本轮无新评价；TheDyrt 51。 2026-12-18 复查：7/17 水电 109 号已订（现水电 139、184、196）；8/7 现 23 位（132、190 已订）；8/21 水电 113 号已订（现 50 位）；8/28 水电 124 号已订（现水电 20 位、总数 70，昨日差 1 结案）；9/4 水电 194 号已订（现水电 101、120、150）；9/11 水电 16 位不变；大格逐号清单与现查多处出入、按计数与水电最小编辑，待下轮逐号定版；计划周末新水电位 0、无新星。本轮无新评价；TheDyrt 51。 2026-12-19 复查：新⭐ 7/24 北营地水电 103 号今晨新出，自动订失败：Reserve 报错后变 Unavailable（疑被抢/临时锁定），重试仍不可订、未付款，103 不列入可订；7/10 现 29 位、8/7 现 24 位、8/21 现 49 位、8/28 现 69 位（水电 20 位不变），清单已按今日逐号更正；9/18 首查 77 位含水电 25 位入站（非计划周末只列不订）。本轮无新评价；TheDyrt 51。 2026-12-20 复查：7/24 现 32/30 清单已逐号更新，水电 103 仍不可订、无水电位；8/7 现 27/25，水电 154 新出（现水电 116、154、189，非计划周末只列不订）；9/4 水电 120 已订（现水电 101、150）；9/18 现 79/77，水电多 139；计划周末新水电位 0、无新⭐、无订位。本轮无新评价；TheDyrt 51。 2026-12-21 复查：6/19 水电 139 已订（现仅 150，另 130 已订）；7/24 现 29/27（177、179、181 已订），103 仍不可订、无水电位；9/18 水电 139 已订、总数 79/77 不变（回补号待逐号）；计划周末新水电位 0、无新⭐、无订位。本轮无新评价。 2026-12-22 复查：7/17 现 10/8（127 已订，水电 139、184、196 不变）；7/31 现 23/21 无水电位；8/14 现 52/50（水电 141 已订，现 130、154、182、184、187、192）；8/28 现 70/68 水电 19 全在；9/18 现 79/77 完整清单定版、水电 20 位；7/24 的 103 仍不可订，计划周末新水电位 0；Sno-Park 季开始公告入详情。本轮无新评价。 2026-12-23 复查：7/17 现 9/7（117 已订，水电 139、184、196 不变）；7/31 现 21/19 无水电位；8/28 现 70/68、水电 18 位（104、144 已订，无新增）；7/24 的 103 仍不可订，计划周末新水电位 0；Sno-Park 季条维持。本轮无新评价。 2026-12-24 复查：7/10 现 30/28（105 已订）；8/7 现 26/24、水电 116、189（154 已订）；8/28 现 69/67、水电 18 位不变（清单暂留）；7/24 的 103 仍不可订，计划周末新水电位 0。本轮无新评价。 2026-12-25 复查：7/17 现 8/6、水电 139、184（196 已订）；7/31 现 20/18（替补无条目）；8/7 现 27/25、水电 116、154、189（154 回补，非计划周末只列）；9/4 现 46/44（136 已订）；9/11 现 67/65、水电 15 位（196 已订）；7/24 的 103 仍不可订，计划周末新水电位 0；新指南 rv-guy Dec 24（非评价，入站待裁）。本轮无新评价。 2026-12-26 复查：14 格计数不变；7/24 的 103 仍不可订，计划周末水电位 6/19 150、7/17 139/184、其余无，新水电位 0；9/18 现 78/77、水电 25 位（清单暂留）；9/25 库存 81/79、水电 27 位，明日首查。本轮无新评价。 2026-12-27 复查：9/25 首查 79/77 水电 25 入站；6/19 水电 150 已订走、8/7 水电 154 已订、7/24 的 103 仍不可订，计划周末新水电位 0。本轮无新评价。 2026-12-28 复查（原始/非 ADA）：6/19 2/0、6/26 3/1、7/3 1/0、7/10 27/25、7/17 7/5、7/24 27/25、7/31 15/13、8/7 23/21、8/14 47/45、8/21 51/49、8/28 69/67、9/4 46/44、9/11 65/63、9/18 79/77、9/25 81/79。7/24 水电无、103 仍不可订；7/17 的 139 既有；8/28 水电 18、9/11 水电 13、9/25 水电 34；计划周末新水电位 0。小红书新帖 NuoNuo《白色圣诞Leavenworth & Wenatchee》2026-12-27 已入详情。 2026-12-28 第二遍：逐号清单已对齐入站（14 格；7/31 无条目、只记计数），more 占位已清。 2026-12-29 复查（原始/非 ADA）：6/19 2/0、6/26 3/1、7/3 1/0、7/10 26/24、7/17 7/5、7/24 26/24、7/31 15/13、8/7 23/21、8/14 42/40、8/21 50/48、8/28 69/67、9/4 45/43、9/11 63/61、9/18 79/77、9/25 79/77。7/24 的 103 仍不可订；7/17 水电仅 139（既有）；8/28 水电 18、9/11 水电 11、9/25 水电 25（昨日 34 作废）；计划周末新水电位 0，无新 ⭐、不下单。9/4 EW 清单 111、189 与 9/18 EW 清单 116、118、126、139、154、174、194 不在可订清单内（清单数与非ADA计数一致），star 只标交集（9/4 仅 191、9/18 共 18 位）。本轮无新评价。 2026-12-30 复查（原始/非 ADA）：6/19 2/0、6/26 3/1、7/3 1/0、7/10 22/20、7/17 6/4、7/24 25/23、7/31 13/11、8/7 22/20、8/14 40/38、8/21 50/48、8/28 69/67、9/4 45/43、9/11 63/61、9/18 79/77、9/25 79/77。7/24 的 103 仍不可订；7/17 水电仅 139（既有）；8/28 水电 18、9/11 水电 11、9/25 水电 25；计划周末新水电位 0，无新 ⭐、不下单。EW 口径复核修正：9/4 水电仅 101（昨日 111、189、191 全错），9/18 水电 25 位重列（昨日清单含不在可订清单的号且漏列），EW 均为可订清单子集。本轮无新评价。 2026-12-31 复查（原始/非 ADA）：6/19 2/0、6/26 2/0、7/3 1/0、7/10 21/19、7/17 5/3、7/24 25/23、7/31 13/11、8/7 22/20、8/14 40/38、8/21 50/48、8/28 69/67、9/4 44/42、9/11 63/61、9/18 79/77、9/25 77/75。6/26 的 115 被订走（仅 ADA 102、149，非 ADA 订满记 soldOut）；7/10 的 195、7/17 的 121、9/4 的 119、9/25 水电 116、118 被订走；7/24 的 103 仍不可订；7/17 水电仍仅 139（既有）；8/28 水电 18、9/11 水电 11、9/25 水电 23；计划周末新水电位 0，无新 ⭐、不下单。本轮无新评价。 2027-01-01 复查（原始/非 ADA）：6/19 2/0、6/26 2/0、7/3 1/0、7/10 20/18、7/17 5/3、7/24 24/22、7/31 12/10、8/7 22/20、8/14 40/38、8/21 50/48、8/28 68/66、9/4 44/42、9/11 63/61、9/18 79/77、9/25 77/75。7/10 的 110、7/24 的 191、7/31 的 107、8/28 的 172（水电 18→17）被订走；7/24 的 103 仍不可订；7/17 水电仍仅 139（既有）；8/28 水电 17、9/11 水电 11、9/25 水电 23；计划周末新水电位 0，无新 ⭐、不下单。本轮无新评价。 2027-01-02 复查（原始/非 ADA）：6/19 2/0、6/26 2/0、7/3 1/0、7/10 17/15、7/17 5/3、7/24 16/14、7/31 10/8、8/7 22/20、8/14 40/38、8/21 49/47、8/28 65/63、9/4 44/42、9/11 62/60、9/18 79/77、9/25 76/74。7/10 的 107、166、167，7/24 的 119、121、122、153、155、157、159、195，7/31 的 167、171，8/21 的 144（水电），8/28 的 103、106、194（均水电，水电 17→14），9/11 的 189（水电 11→10），9/25 的 187（水电 23→22）被订走；7/24 的 103 仍不可订（二遍复核）；7/17 水电仍仅 139（既有）；计划周末新水电位 0，无新 ⭐、不下单。本轮无新评价。",
    soldOutWeekends: ["2027-07-03", "2027-06-26"],
  },
];

/** 本次现查覆盖过的华盛顿州营地 id（用于算“这周没位”） */
export const CHECKED_WA_CAMP_IDS = [26, 27, 1, 5, 8, 28, 30, 44, 25, 2, 9, 16, 40, 41, 42, 43];
