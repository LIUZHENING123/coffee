/**
 * 가상 카페: 달맞이 골목 카페 (Moonrise Lane Cafe)
 * 30일간 (2026.11.01 ~ 2026.11.30) 메뉴 5종 판매 데이터
 */

const CAFE_INFO = {
  name: "달맞이 골목 카페",
  description: "가상의 따뜻한 동네 카페 매출 대시보드",
  period: "2026-11-01 ~ 2026-11-30 (30일간)",
  currency: "원"
};

// 메뉴 5종 정보
const CAFE_MENUS = [
  { id: "americano", name: "아메리카노", price: 4500, color: "#4A3525" },
  { id: "latte", name: "카페 라떼", price: 5000, color: "#967259" },
  { id: "vanilla", name: "바닐라빈 라떼", price: 5500, color: "#DDB892" },
  { id: "strawberry", name: "딸기 연유 라떼", price: 6200, color: "#DE7A7E" },
  { id: "einspanner", name: "콜드브루 아인슈페너", price: 6500, color: "#634832" }
];

// 30일치 일별 판매량 원본 데이터 (수량)
// 2026년 11월 1일은 일요일부터 시작
const RAW_DAILY_SALES = [
  // 1주차
  { date: "2026-11-01", dayOfWeek: "일", quantities: { americano: 92, latte: 58, vanilla: 42, strawberry: 38, einspanner: 35 } },
  { date: "2026-11-02", dayOfWeek: "월", quantities: { americano: 58, latte: 34, vanilla: 22, strawberry: 16, einspanner: 15 } },
  { date: "2026-11-03", dayOfWeek: "화", quantities: { americano: 62, latte: 36, vanilla: 25, strawberry: 18, einspanner: 17 } },
  { date: "2026-11-04", dayOfWeek: "수", quantities: { americano: 66, latte: 40, vanilla: 26, strawberry: 20, einspanner: 19 } },
  { date: "2026-11-05", dayOfWeek: "목", quantities: { americano: 70, latte: 42, vanilla: 28, strawberry: 21, einspanner: 20 } },
  { date: "2026-11-06", dayOfWeek: "금", quantities: { americano: 84, latte: 50, vanilla: 35, strawberry: 30, einspanner: 27 } },
  { date: "2026-11-07", dayOfWeek: "토", quantities: { americano: 105, latte: 65, vanilla: 48, strawberry: 45, einspanner: 40 } },
  
  // 2주차
  { date: "2026-11-08", dayOfWeek: "일", quantities: { americano: 96, latte: 60, vanilla: 45, strawberry: 40, einspanner: 37 } },
  { date: "2026-11-09", dayOfWeek: "월", quantities: { americano: 55, latte: 32, vanilla: 20, strawberry: 15, einspanner: 14 } },
  { date: "2026-11-10", dayOfWeek: "화", quantities: { americano: 60, latte: 35, vanilla: 24, strawberry: 17, einspanner: 16 } },
  { date: "2026-11-11", dayOfWeek: "수", quantities: { americano: 72, latte: 44, vanilla: 29, strawberry: 24, einspanner: 22 } },
  { date: "2026-11-12", dayOfWeek: "목", quantities: { americano: 68, latte: 41, vanilla: 27, strawberry: 20, einspanner: 19 } },
  { date: "2026-11-13", dayOfWeek: "금", quantities: { americano: 88, latte: 53, vanilla: 37, strawberry: 32, einspanner: 29 } },
  { date: "2026-11-14", dayOfWeek: "토", quantities: { americano: 110, latte: 68, vanilla: 50, strawberry: 48, einspanner: 43 } },
  
  // 3주차
  { date: "2026-11-15", dayOfWeek: "일", quantities: { americano: 94, latte: 59, vanilla: 43, strawberry: 39, einspanner: 36 } },
  { date: "2026-11-16", dayOfWeek: "월", quantities: { americano: 54, latte: 31, vanilla: 21, strawberry: 14, einspanner: 13 } },
  { date: "2026-11-17", dayOfWeek: "화", quantities: { americano: 63, latte: 37, vanilla: 25, strawberry: 19, einspanner: 17 } },
  { date: "2026-11-18", dayOfWeek: "수", quantities: { americano: 67, latte: 39, vanilla: 27, strawberry: 21, einspanner: 20 } },
  { date: "2026-11-19", dayOfWeek: "목", quantities: { americano: 71, latte: 43, vanilla: 29, strawberry: 22, einspanner: 21 } },
  { date: "2026-11-20", dayOfWeek: "금", quantities: { americano: 86, latte: 52, vanilla: 36, strawberry: 31, einspanner: 28 } },
  { date: "2026-11-21", dayOfWeek: "토", quantities: { americano: 108, latte: 66, vanilla: 49, strawberry: 46, einspanner: 41 } },
  
  // 4주차
  { date: "2026-11-22", dayOfWeek: "일", quantities: { americano: 98, latte: 62, vanilla: 44, strawberry: 42, einspanner: 38 } },
  { date: "2026-11-23", dayOfWeek: "월", quantities: { americano: 56, latte: 33, vanilla: 23, strawberry: 16, einspanner: 15 } },
  { date: "2026-11-24", dayOfWeek: "화", quantities: { americano: 64, latte: 38, vanilla: 26, strawberry: 18, einspanner: 18 } },
  { date: "2026-11-25", dayOfWeek: "수", quantities: { americano: 69, latte: 42, vanilla: 28, strawberry: 22, einspanner: 20 } },
  { date: "2026-11-26", dayOfWeek: "목", quantities: { americano: 73, latte: 45, vanilla: 30, strawberry: 23, einspanner: 22 } },
  { date: "2026-11-27", dayOfWeek: "금", quantities: { americano: 90, latte: 55, vanilla: 38, strawberry: 33, einspanner: 30 } },
  { date: "2026-11-28", dayOfWeek: "토", quantities: { americano: 112, latte: 70, vanilla: 52, strawberry: 49, einspanner: 45 } },
  
  // 5주차 (나머지 2일)
  { date: "2026-11-29", dayOfWeek: "일", quantities: { americano: 95, latte: 61, vanilla: 43, strawberry: 41, einspanner: 37 } },
  { date: "2026-11-30", dayOfWeek: "월", quantities: { americano: 57, latte: 35, vanilla: 22, strawberry: 17, einspanner: 16 } }
];

// 데이터 계산 및 구조화
const PROCESSED_DATA = (function() {
  const priceMap = {};
  CAFE_MENUS.forEach(m => { priceMap[m.id] = m.price; });

  let grandTotalRevenue = 0;
  let grandTotalQty = 0;

  // 메뉴별 누적
  const menuSummary = {};
  CAFE_MENUS.forEach(m => {
    menuSummary[m.id] = { id: m.id, name: m.name, price: m.price, totalQty: 0, totalRevenue: 0, color: m.color };
  });

  // 요일별 누적
  const weekdayOrder = ["월", "화", "수", "목", "금", "토", "일"];
  const weekdaySummary = {};
  weekdayOrder.forEach(day => {
    weekdaySummary[day] = { day, count: 0, totalRevenue: 0, totalQty: 0 };
  });

  // 일별 계산
  const dailyList = RAW_DAILY_SALES.map(item => {
    let dayQty = 0;
    let dayRevenue = 0;
    const itemSales = {};

    CAFE_MENUS.forEach(menu => {
      const q = item.quantities[menu.id] || 0;
      const rev = q * menu.price;
      dayQty += q;
      dayRevenue += rev;
      itemSales[menu.id] = { qty: q, revenue: rev };

      // 메뉴별 누적 가산
      menuSummary[menu.id].totalQty += q;
      menuSummary[menu.id].totalRevenue += rev;
    });

    grandTotalRevenue += dayRevenue;
    grandTotalQty += dayQty;

    // 요일별 누적 가산
    weekdaySummary[item.dayOfWeek].count += 1;
    weekdaySummary[item.dayOfWeek].totalRevenue += dayRevenue;
    weekdaySummary[item.dayOfWeek].totalQty += dayQty;

    return {
      date: item.date,
      dayOfWeek: item.dayOfWeek,
      label: item.date.slice(5) + ` (${item.dayOfWeek})`,
      shortDate: item.date.slice(8) + "일",
      quantities: item.quantities,
      sales: itemSales,
      totalQty: dayQty,
      totalRevenue: dayRevenue
    };
  });

  // 요일별 평균 계산
  const weekdayList = weekdayOrder.map(day => {
    const data = weekdaySummary[day];
    const avgRevenue = data.count > 0 ? Math.round(data.totalRevenue / data.count) : 0;
    const avgQty = data.count > 0 ? Math.round(data.totalQty / data.count) : 0;
    const revenueShare = grandTotalRevenue > 0 ? ((data.totalRevenue / grandTotalRevenue) * 100).toFixed(1) : 0;
    return {
      day,
      daysCount: data.count,
      totalRevenue: data.totalRevenue,
      avgRevenue,
      avgQty,
      revenueShare: parseFloat(revenueShare)
    };
  });

  // 최고 매출일 찾기
  let bestDay = dailyList[0];
  dailyList.forEach(d => {
    if (d.totalRevenue > bestDay.totalRevenue) {
      bestDay = d;
    }
  });

  // 베스트셀러 메뉴 찾기
  let bestMenu = menuSummary[CAFE_MENUS[0].id];
  Object.values(menuSummary).forEach(m => {
    if (m.totalQty > bestMenu.totalQty) {
      bestMenu = m;
    }
  });

  return {
    cafeInfo: CAFE_INFO,
    menus: CAFE_MENUS,
    dailyList,
    menuSummary: Object.values(menuSummary),
    weekdayList,
    totals: {
      totalRevenue: grandTotalRevenue,
      totalQty: grandTotalQty,
      avgDailyRevenue: Math.round(grandTotalRevenue / dailyList.length),
      avgDailyQty: Math.round(grandTotalQty / dailyList.length),
      bestDay,
      bestMenu
    }
  };
})();
