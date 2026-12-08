// 欄位順序：類別、店家、品名、糖冰、客製、Serena 的筆記、偏好標籤。
// 標籤可用「咀嚼」「清爽」「CP 值」。鮮奶茶與果茶偏好由第一欄判斷。
const drinkRows = [
  ["奶", "迷客夏", "琥珀烏龍拿鐵", "一分糖・微冰"],
  ["奶", "茶湯會", "珍珠觀音拿鐵", "無糖・微冰", "珍珠換波霸", "鮮奶茶加料不用錢", ["咀嚼", "CP 值"]],
  ["奶", "茶湯會", "四季春珍珠蜂蜜拿鐵", "無糖・微冰", "珍珠換波霸", "無糖也有蜂蜜的甜味，很甜。鮮奶茶加料不用錢", ["咀嚼", "CP 值"]],
  ["奶", "50 嵐", "重焙烏龍拿鐵", "無糖・微冰", "加波霸", "鮮奶茶加料不用錢", ["咀嚼", "CP 值"]],
  ["奶", "青山", "蕎麥珍珠夏青那堤", "無糖・微冰", "", "", ["咀嚼"]],
  ["奶", "萬波", "鐵觀音拿鐵", "微微糖・微冰"],
  ["奶", "麻古", "鐵觀音拿鐵", "一分糖・微冰", "", "鮮奶茶加料不用錢", ["CP 值"]],
  ["奶", "Mr.Wish", "小焙烏龍拿鐵", "一分糖・微冰", "加晶球波波", "", ["咀嚼"]],
  ["奶", "上宇林", "紅龍鮮奶茶", "無糖・微冰", "加粉角", "", ["咀嚼"]],
  ["奶", "蓁香茗茶", "烏龍鮮奶茶", "無糖・微冰", "加珍珠", "無糖也很甜", ["咀嚼"]],
  ["奶", "御典茶", "蒙古鮮奶茶", "無糖・微冰", "混珠", "", ["咀嚼"]],
  ["奶", "Mateas", "茶王鮮奶茶", "一分糖・微冰", "加珍珠", "鮮奶茶加料不用錢", ["咀嚼", "CP 值"]],
  ["奶", "金聯發", "黑糖龍馥拿鐵", "微糖・微冰"],
  ["奶", "先喝道", "伯爵鮮奶茶", "微微糖・微冰"],
  ["奶", "清心", "隱藏版", "微蜜・微冰"],
  ["奶", "Mr.Wish", "綠茶鮮奶", "一分糖・微冰", "加晶球波波", "", ["咀嚼"]],
  ["奶", "樂羽台茶", "老樹烏龍拿鐵", "無糖・微冰", "加波霸", "", ["咀嚼"]],
  ["奶", "天仁茗茶", "四季烏龍鮮奶", "一分糖・微冰", "也可以加波霸", "加波霸也不錯", ["咀嚼"]],
  ["奶", "天仁茗茶", "1985 鮮奶茶", "一分糖・微冰", "換蜂蜜，也可以加波霸", "加波霸也不錯", ["咀嚼"]],
  ["奶", "天仁茗茶", "妲克拿鐵", "一分糖・微冰", "也可以加波霸", "加波霸也不錯", ["咀嚼"]],
  ["奶", "天仁茗茶", "913 鮮奶茶", "一分糖・微冰", "也可以加波霸", "加波霸也不錯", ["咀嚼"]],
  ["奶", "星巴克", "伯爵茶那堤", "去冰", "大杯押兩下"],
  ["奶", "一手私藏", "烏龍茶拿鐵", "一分糖・微冰"],
  ["奶", "約翰紅茶公司", "雨果那堤", "一分糖・微冰", "加波霸", "", ["咀嚼"]],
  ["奶", "鹽埕區紅茶阿嬤", "紅茶牛奶", "固定糖冰"],
  ["奶", "迷客夏", "茉香綠茶拿鐵", "一分糖・微冰"],
  ["奶", "茶湯會", "普洱珍珠拿鐵", "無糖・去冰", "珍珠換波霸", "", ["咀嚼"]],
  ["果", "麻古", "葡萄柚果粒茶", "0.5 分糖・微冰", "加一顆梅子，基底換金萱", "", ["咀嚼", "清爽"]],
  ["果", "水巷茶弄", "膠原愛玉小紫蘇", "", "加酸", "", ["咀嚼", "清爽"]],
  ["果", "樂法", "芭樂檸檬綠", "無糖・微冰", "", "", ["清爽"]],
  ["果", "COCO", "葡萄柚果粒茶", "", "", "", ["咀嚼", "清爽"]],
  ["果", "Comebuy", "玉荷冰綠", "無糖・正常冰", "", "無糖超甜，要冰塊稀釋"],
  ["果", "大茗", "翡翠柳橙青", "一分糖・微冰", "", "", ["清爽"]],
  ["果", "迷客夏", "香柚綠茶", "一分糖・微冰", "", "", ["清爽"]],
  ["果", "迷客夏", "柳丁綠茶", "一分糖・微冰", "", "", ["清爽"]],
  ["果", "醋吧", "甘蔗香檸茶", "一分糖・微冰", "", "", ["清爽"]],
  ["果", "大苑子", "柚美粒", "無糖・去冰", "", "", ["咀嚼", "清爽"]],
  ["果", "UG", "葡柚十五茉", "一分糖・微冰", "", "", ["清爽"]],
  ["果", "烏弄", "蜜魯"],
  ["果", "烏弄", "冬露冬片", "無糖・微冰", "加波霸", "", ["咀嚼"]],
  ["果", "50 嵐", "八冰綠", "", "加波霸", "加料不用錢", ["咀嚼", "清爽", "CP 值"]],
  ["果", "十謙", "春盛", "", "", "清爽系，酸一點的果茶，好讚", ["清爽"]],
  ["果", "十謙", "秋樂", "", "", "芭樂味，也不錯喝。想要更清爽就喝春盛"],
  ["果", "Mr.Wish", "黃枝香烏龍", "一分糖・微冰", "加茶凍", "", ["咀嚼"]],
  ["果", "大茗", "熟成油切蕎麥", "無糖・微冰", "加波霸", "", ["咀嚼", "清爽"]],
  ["果", "天仁茗茶", "香橙綠茶", "微糖・少冰", "", "", ["清爽"]],
  ["果", "先喝道", "水果茶系列", "微微糖・微冰", "", "水果茶都很好喝"],
  ["果", "可不可", "春芽冷露", "無糖・微冰", "加波霸", "無糖就是冬瓜甜", ["咀嚼"]],
];

const avoidRows = [
  {
    shop: "吳家紅茶冰",
    orders: ["紅茶鮮奶・微糖微冰", "烏龍鮮奶・一分糖微冰"],
    note: "都很稀又沒味道。",
  },
  {
    shop: "紅茶老爹",
    orders: ["烏龍鮮奶茶加波霸"],
    note: "很糟又貴，去喝 50 嵐。",
  },
];

// 熱量以來源標示的條件為準。
// 店家｜品名對應到 [熱量、標示條件、來源名稱、來源網址、補充說明]。
const drinkCalories = {
  "迷客夏｜琥珀烏龍拿鐵": [
    ["中杯 185 大卡","原品參考","外部資料","https://dailydietitian.com.tw/%E8%BF%B7%E5%AE%A2%E5%A4%8F%E5%AE%8C%E6%95%B4%E8%8F%9C%E5%96%AE-%E7%86%B1%E9%87%8F-%E7%B3%96%E9%87%8F-%E5%83%B9%E6%A0%BC/"],
    ["大杯 242 大卡","最高值","門市菜單","https://www.foodpanda.com.tw/restaurant/yl6g/mi-ke-xia-milksha-yun-lin-tu-ku-dian"],
  ],
  "茶湯會｜珍珠觀音拿鐵": [
    ["冷飲 487 大卡","冷飲原配方（含珍珠）","門市菜單","https://apple-maps-app-clip.failover.ubereats.com/tw/store/%E8%8C%B6%E6%B9%AF%E6%9C%83-%E5%85%A7%E6%B9%96%E6%B1%9F%E5%8D%97%E5%BA%97/-jyvBXWaTrqmkNiPj12oNw","無糖換波霸的熱量未標示。"],
  ],
  "茶湯會｜四季春珍珠蜂蜜拿鐵": [
    ["冷飲 492 大卡","冷飲原配方（含蜂蜜和珍珠）","門市菜單","https://www.ubereats.com/tw/store/%E8%8C%B6%E6%B9%AF%E6%9C%83-%E9%B3%B3%E5%B1%B1%E5%85%89%E9%81%A0%E5%BA%97/V2OPe0EpSDmbhgrxrBqAHA","無糖留蜂蜜、換波霸的熱量未標示。"],
  ],
  "50 嵐｜重焙烏龍拿鐵": [
    ["中杯 414.6 大卡 / 大杯 603.9 大卡","冷飲原配方（已含波霸）","門市菜單","https://www.foodpanda.com.tw/restaurant/emep/50lan-jia-yi-da-lin-dian","無糖微冰的熱量未標示。"],
  ],
  "青山｜蕎麥珍珠夏青那堤": [
    ["中杯 332 大卡 / 大杯 473 大卡","最高值（已含蕎麥珍珠）","門市菜單","https://www.foodpanda.com.tw/restaurant/n1k8/qing-shan-qing-cha-zhuan-ye-zhi-zuo-tai-nan-xin-shi-dian"],
  ],
  "麻古｜鐵觀音拿鐵": [
    ["大杯 239 大卡","一分糖","門市菜單","https://www.ubereats.com/tw/brand-city/miaoli-mia/macu","微冰的熱量未另列。"],
    ["大杯 312 大卡 / 瓶裝 391 大卡","全糖原品","門市菜單","https://www.ubereats.com/tw/brand-city/miaoli-mia/macu"],
  ],
  "Mr.Wish｜小焙烏龍拿鐵": [
    ["大杯 317 大卡 / 瓶裝 442 大卡","全糖原品","門市菜單","https://www.foodpanda.com.tw/restaurant/te36/mr-wish-xi-wang-hao-cha-tao-yuan-zhong-zheng-dian-te36","未含晶球波波。"],
  ],
  "上宇林｜紅龍鮮奶茶": [
    ["門市杯 295 大卡","原品","門市菜單","https://www.foodpanda.com.tw/restaurant/l4uf/shang-yu-lin-xin-zhu-xi-da-dian","未含粉角。"],
  ],
  "Mateas｜茶王鮮奶茶": [
    ["大杯 298 大卡","原品","外部資料","https://baliman.tw/blog/post/mateas-menu","未含珍珠。"],
  ],
  "先喝道｜伯爵鮮奶茶": [
    ["大杯 319 大卡","皇家伯爵拿鐵參考","品牌官網","https://www.taotaotea.com.tw/pages/earl-grey-tea-latte","以官網品名對照，微微糖的熱量未標示。"],
  ],
  "清心｜隱藏版": [
    ["中杯 356 大卡 / 大杯 541 大卡","少蜜・正常冰（含珍珠）","品牌官網","https://www.chingshin.tw/product/pearl-puer-tea-with-fresh-milk-and-honey","微蜜微冰的熱量未標示。"],
  ],
  "Mr.Wish｜綠茶鮮奶": [
    ["大杯 317 大卡 / 瓶裝 442 大卡","全糖原品","門市菜單","https://www.foodpanda.com.tw/restaurant/te36/mr-wish-xi-wang-hao-cha-tao-yuan-zhong-zheng-dian-te36","未含晶球波波。"],
  ],
  "樂羽台茶｜老樹烏龍拿鐵": [
    ["冰飲 272 大卡","冰飲原品（老樹烏龍醇拿鐵）","門市菜單","https://www.foodpanda.com.tw/restaurant/tb1i/le-tai-yu-cha-da-liao-feng-lin-dian","未含波霸。"],
  ],
  "天仁茗茶｜四季烏龍鮮奶": [
    ["中杯 225 大卡 / 大杯 364 大卡","ToGo 冷飲原配方","品牌官網","https://www.tenren.com.tw/UpFiles/10/Goods_CatFile654036521237004377/%E5%A4%A9%E4%BB%81%E5%96%AB%E8%8C%B6%E8%B6%A3ToGo%E7%86%B1%E7%B3%96%E9%87%8F%E5%8F%8A%E5%92%96%E5%95%A1%E5%9B%A0%E8%A1%A820250716%28%E8%A5%BF%E8%A5%BF%E9%87%8C%E5%86%B0%E8%8C%B6%29.pdf#page=1","未含加點的波霸。"],
  ],
  "天仁茗茶｜913 鮮奶茶": [
    ["中杯 225 大卡 / 大杯 364 大卡","ToGo 冷飲原配方","品牌官網","https://www.tenren.com.tw/UpFiles/10/Goods_CatFile654036521237004377/%E5%A4%A9%E4%BB%81%E5%96%AB%E8%8C%B6%E8%B6%A3ToGo%E7%86%B1%E7%B3%96%E9%87%8F%E5%8F%8A%E5%92%96%E5%95%A1%E5%9B%A0%E8%A1%A820250716%28%E8%A5%BF%E8%A5%BF%E9%87%8C%E5%86%B0%E8%8C%B6%29.pdf#page=1","未含加點的波霸。"],
  ],
  "星巴克｜伯爵茶那堤": [
    ["中杯 154 大卡 / 大杯 204 大卡 / 特大杯 255 大卡","冰飲原配方","品牌官網","https://www.starbucks.com.tw/products/drinks/product.jspx?catId=119&id=913","押兩下糖漿與去冰的熱量未標示。"],
  ],
  "一手私藏｜烏龍茶拿鐵": [
    ["大杯 290 大卡","全糖原品","門市菜單","https://www.ubereats.com/ca/store/%E4%B8%80%E6%89%8B%E7%A7%81%E8%97%8F%E4%B8%96%E7%95%8C%E7%B4%85%E8%8C%B6-%E6%96%B0%E8%8E%8A%E7%A6%8F%E6%A8%82%E5%BA%97/j2-tZ8H9XCOTEBYqmjQpUQ"],
  ],
  "約翰紅茶公司｜雨果那堤": [
    ["中杯 233 大卡 / 大杯 287 大卡","冰飲原品（2022 年）","外部資料","https://drremin.pixnet.net/blog/posts/16067468024","歷史資料，未含波霸。"],
  ],
  "迷客夏｜茉香綠茶拿鐵": [
    ["中杯 186 大卡","原品參考","外部資料","https://dailydietitian.com.tw/%E8%BF%B7%E5%AE%A2%E5%A4%8F%E5%AE%8C%E6%95%B4%E8%8F%9C%E5%96%AE-%E7%86%B1%E9%87%8F-%E7%B3%96%E9%87%8F-%E5%83%B9%E6%A0%BC/"],
    ["大杯 243 大卡","最高值","門市菜單","https://www.foodpanda.com.tw/restaurant/yl6g/mi-ke-xia-milksha-yun-lin-tu-ku-dian"],
  ],
  "茶湯會｜普洱珍珠拿鐵": [
    ["冷飲 489 大卡","冷飲原配方（含珍珠）","外送菜單","https://guava.failover.uber.com/tw-en/brand-city/chung-ho-nwt/tptea","無糖去冰、換波霸的熱量未標示。"],
  ],
  "麻古｜葡萄柚果粒茶": [
    ["大杯 274 大卡","原茶底・一分糖","門市菜單","https://www.foodpanda.com.tw/restaurant/qc7m/ma-gu-cha-fang-tu-ku-dian","加梅、換金萱與 0.5 分糖的熱量未標示。"],
    ["大杯 348 大卡","原茶底・全糖","門市菜單","https://www.foodpanda.com.tw/restaurant/qc7m/ma-gu-cha-fang-tu-ku-dian"],
  ],
  "水巷茶弄｜膠原愛玉小紫蘇": [
    ["門市杯 308 大卡","冰飲固定甜度","門市菜單","https://www.foodpanda.com.tw/restaurant/d7rf/shui-xiang-cha-nong-yuan-lin-zhong-shan-dian","未含額外加酸。"],
  ],
  "樂法｜芭樂檸檬綠": [
    ["大杯 252 大卡","原品","業者登錄","https://foodtracer.health.gov.taipei/UniPages/CustPageView?company_id=54688322&fid=98e445de-1314-4f3c-99bb-0abd8d7c5296&itemno=201&mid=e85a79c7-cd54-4aa5-9719-c8a9d0e575ce"],
  ],
  "COCO｜葡萄柚果粒茶": [
    ["大杯 341 大卡","全糖最高值","門市菜單","https://www.ubereats.com/tw-en/store/coco%E9%83%BD%E5%8F%AF-%E9%A3%9F%E5%93%81%E5%BA%97/KNRC902BSpu1Mmx8Jtmxbg"],
  ],
  "Comebuy｜玉荷冰綠": [
    ["大杯 284.8 大卡","冰飲原品（含荔枝露）","門市菜單","https://www.foodpanda.com.tw/restaurant/xa2d/comebuy-shu-lin-tai-yuan-dian","無糖正常冰的熱量未標示。"],
  ],
  "大茗｜翡翠柳橙青": [
    ["大杯 297 大卡","冷飲原品（柳橙翡翠青）","門市菜單","https://www.foodpanda.com.tw/restaurant/nlzi/da-ming-ben-wei-zhi-cha-tang-jia-yi-wen-hua-dian"],
  ],
  "迷客夏｜香柚綠茶": [
    ["大杯 274 大卡","冷飲最高值","門市菜單","https://www.foodpanda.com.tw/restaurant/prju/mi-ke-xia-milksha-lin-kou-wen-hua-dian"],
  ],
  "迷客夏｜柳丁綠茶": [
    ["大杯 251 大卡","冷飲最高值","門市菜單","https://www.foodpanda.com.tw/restaurant/prju/mi-ke-xia-milksha-lin-kou-wen-hua-dian"],
  ],
  "醋吧｜甘蔗香檸茶": [
    ["每杯 80 大卡","半糖（杯型未列）","門市菜單","https://www.foodpanda.com.tw/restaurant/wpkh/cu-ba-shui-guo-cha-zuo-ying"],
  ],
  "大苑子｜柚美粒": [
    ["大杯 224 大卡","原品","門市菜單","https://www.ubereats.com/tw-en/store/%E5%A4%A7%E8%8B%91%E5%AD%90-%E5%8F%B0%E5%8C%97%E5%A4%A7%E5%AE%89%E4%B9%9F%E6%80%9D%E5%BA%97/4KXUq9ypXIGsBgrqgMGbmA"],
  ],
  "UG｜葡柚十五茉": [
    ["大杯 228 大卡","全糖原品","業者登錄","https://food-safety.tycg.gov.tw/TYFoodProductDetail.aspx?id=2d692065-3b73-f011-a203-005056b7f485&n=1075&pid=2b900d6f-df83-f011-a203-005056b7f485&sms=0","一分糖微冰的熱量未標示。"],
  ],
  "烏弄｜蜜魯": [
    ["門市杯 257 大卡","固定甜度與冰量","門市菜單","https://www.foodpanda.com.tw/restaurant/c5eb/wu-nong-zhong-shan-qing-guang-dian"],
  ],
  "烏弄｜冬露冬片": [
    ["大杯 271 大卡","原品","門市菜單","https://www.ubereats.com/tw-en/store/%E7%83%8F%E5%BC%84-%E5%8F%B0%E5%8C%97%E6%99%B4%E5%85%89%E5%BA%97/-3q0wzk3Vrqptxh1GvBZ3A","未含波霸。"],
  ],
  "50 嵐｜八冰綠": [
    ["中杯 193.2 大卡 / 大杯 276 大卡","冷飲原品","門市菜單","https://www.foodpanda.com.tw/restaurant/emep/50lan-jia-yi-da-lin-dian","未含波霸。"],
  ],
  "Mr.Wish｜黃枝香烏龍": [
    ["大杯 184 大卡 / 瓶裝 230 大卡","全糖原品","門市菜單","https://www.foodpanda.com.tw/restaurant/te36/mr-wish-xi-wang-hao-cha-tao-yuan-zhong-zheng-dian-te36","未含茶凍。"],
  ],
  "大茗｜熟成油切蕎麥": [
    ["大杯 167 大卡","原品最高值","門市菜單","https://www.foodpanda.com.tw/restaurant/nlzi/da-ming-ben-wei-zhi-cha-tang-jia-yi-wen-hua-dian","未含波霸。"],
  ],
  "天仁茗茶｜香橙綠茶": [
    ["中杯 219 大卡 / 大杯 354 大卡","ToGo 冷飲原配方","品牌官網","https://www.tenren.com.tw/UpFiles/10/Goods_CatFile654036521237004377/%E5%A4%A9%E4%BB%81%E5%96%AB%E8%8C%B6%E8%B6%A3ToGo%E7%86%B1%E7%B3%96%E9%87%8F%E5%8F%8A%E5%92%96%E5%95%A1%E5%9B%A0%E8%A1%A820250716%28%E8%A5%BF%E8%A5%BF%E9%87%8C%E5%86%B0%E8%8C%B6%29.pdf#page=1"],
  ],
  "先喝道｜水果茶系列": [
    ["中杯 217 大卡 / 大杯 298 大卡","以英式水果茶為例","門市菜單","https://www.ubereats.com/tw/store/%E5%85%88%E5%96%9D%E9%81%93-%E6%A1%83%E5%9C%92%E6%A5%8A%E6%A2%85%E5%BA%97/co_rXMFmUqSNZc-bSL8jZw","其他水果茶品項和客製糖冰的熱量依配方而異。"],
  ],
  "可不可｜春芽冷露": [
    ["中杯 135 大卡 / 大杯 211 大卡","原品最高值","品牌官網","https://kebuke.com/wp-content/uploads/2023/08/2023.08.29_%E8%8F%9C%E5%96%AE%E6%9B%B4%E6%96%B0-1.pdf#page=3","未含波霸。無糖點法仍有冬瓜露。"],
  ],
  "吳家紅茶冰｜紅茶鮮奶": [
    ["大杯 232 大卡 / 特大杯 294 大卡","同店紅茶牛奶參考","門市菜單","https://www.foodpanda.com.tw/restaurant/i4ia/wu-jia-hong-cha-bing-tai-nan-kai-yuan-dian","門市標示的是紅茶牛奶，與清單的紅茶鮮奶品名不同。"],
  ],
};
