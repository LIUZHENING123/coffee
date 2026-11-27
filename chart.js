/**
 * 달맞이 골목 카페 매출 대시보드 차트 및 UI 렌더링 스크립트
 */

document.addEventListener("DOMContentLoaded", function () {
  if (typeof PROCESSED_DATA === "undefined") {
    console.error("PROCESSED_DATA를 찾을 수 없습니다. data.js가 제대로 로드되었는지 확인하세요.");
    return;
  }

  const { cafeInfo, menus, dailyList, menuSummary, weekdayList, totals } = PROCESSED_DATA;

  // 1. KPI 요약 카드 렌더링
  renderKpiCards(totals);

  // 2. 기능 ①: 일별 매출 꺾은선 차트 (Line Chart)
  renderDailyRevenueChart(dailyList);

  // 3. 기능 ②: 메뉴별 판매량 막대 차트 (Bar Chart)
  renderMenuSalesChart(menuSummary);

  // 4. 기능 ③: 요일별 평균 매출 표 (Table)
  renderWeekdayTable(weekdayList, totals.totalRevenue);
});

// 통화 포맷 유틸리티
function formatWon(num) {
  return Number(num).toLocaleString("ko-KR") + "원";
}

function formatNumber(num) {
  return Number(num).toLocaleString("ko-KR");
}

// KPI 카드 렌더링
function renderKpiCards(totals) {
  const kpiTotalRevenue = document.getElementById("kpi-total-revenue");
  const kpiTotalQty = document.getElementById("kpi-total-qty");
  const kpiAvgRevenue = document.getElementById("kpi-avg-revenue");
  const kpiBestDay = document.getElementById("kpi-best-day");

  if (kpiTotalRevenue) kpiTotalRevenue.textContent = formatWon(totals.totalRevenue);
  if (kpiTotalQty) kpiTotalQty.textContent = `${formatNumber(totals.totalQty)} 잔`;
  if (kpiAvgRevenue) kpiAvgRevenue.textContent = formatWon(totals.avgDailyRevenue);
  if (kpiBestDay) {
    kpiBestDay.innerHTML = `
      <span class="highlight-date">${totals.bestDay.date} (${totals.bestDay.dayOfWeek})</span>
      <span class="highlight-val">${formatWon(totals.bestDay.totalRevenue)}</span>
    `;
  }
}

// 기능 ① 일별 매출 꺾은선 차트
function renderDailyRevenueChart(dailyList) {
  const canvas = document.getElementById("dailyRevenueChart");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  // 그라디언트 배경 생성
  const gradient = ctx.createLinearGradient(0, 0, 0, 360);
  gradient.addColorStop(0, "rgba(164, 98, 59, 0.35)");
  gradient.addColorStop(1, "rgba(164, 98, 59, 0.0)");

  const labels = dailyList.map(d => `${parseInt(d.date.slice(8))}일(${d.dayOfWeek})`);
  const revenues = dailyList.map(d => d.totalRevenue);
  const quantities = dailyList.map(d => d.totalQty);

  new Chart(ctx, {
    type: "line",
    data: {
      labels: labels,
      datasets: [
        {
          label: "일일 매출액",
          data: revenues,
          borderColor: "#8B4513",
          backgroundColor: gradient,
          fill: true,
          tension: 0.32,
          borderWidth: 2.5,
          pointBackgroundColor: "#8B4513",
          pointBorderColor: "#FFFFFF",
          pointBorderWidth: 1.5,
          pointRadius: 4,
          pointHoverRadius: 6,
          pointHoverBackgroundColor: "#5C2C0B",
          pointHoverBorderColor: "#FFFFFF",
          pointHoverBorderWidth: 2
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: "index",
        intersect: false
      },
      plugins: {
        legend: {
          display: true,
          position: "top",
          labels: {
            boxWidth: 14,
            font: { family: "'Pretendard', sans-serif", size: 12, weight: "600" },
            color: "#4A3B32"
          }
        },
        tooltip: {
          backgroundColor: "rgba(44, 30, 22, 0.92)",
          titleFont: { family: "'Pretendard', sans-serif", size: 13, weight: "700" },
          bodyFont: { family: "'Pretendard', sans-serif", size: 12 },
          padding: 12,
          cornerRadius: 8,
          callbacks: {
            label: function (context) {
              const rev = context.parsed.y;
              const idx = context.dataIndex;
              const qty = quantities[idx];
              return ` 매출액: ${formatWon(rev)} (판매: ${formatNumber(qty)}잔)`;
            }
          }
        }
      },
      scales: {
        x: {
          grid: {
            display: false
          },
          ticks: {
            font: { family: "'Pretendard', sans-serif", size: 11 },
            color: "#7D6B5D",
            maxRotation: 45,
            minRotation: 0,
            autoSkip: true,
            maxTicksLimit: 15
          }
        },
        y: {
          beginAtZero: false,
          grid: {
            color: "rgba(0, 0, 0, 0.05)"
          },
          ticks: {
            font: { family: "'Pretendard', sans-serif", size: 11 },
            color: "#7D6B5D",
            callback: function (value) {
              return (value / 10000).toLocaleString() + "만원";
            }
          }
        }
      }
    }
  });
}

// 기능 ② 메뉴별 판매량 막대 차트
function renderMenuSalesChart(menuSummary) {
  const canvas = document.getElementById("menuSalesChart");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  // 판매량 기준 내림차순 정렬 복사본
  const sorted = [...menuSummary].sort((a, b) => b.totalQty - a.totalQty);

  const labels = sorted.map(m => m.name);
  const quantities = sorted.map(m => m.totalQty);
  const revenues = sorted.map(m => m.totalRevenue);
  const colors = [
    "#59381E", // 딥 에스프레소
    "#8B5A2B", // 따뜻한 라떼 브라운
    "#B6825B", // 카라멜 탠
    "#D9777F", // 딸기 로즈
    "#3E2723"  // 다크 브루
  ];

  new Chart(ctx, {
    type: "bar",
    data: {
      labels: labels,
      datasets: [
        {
          label: "총 판매량 (잔)",
          data: quantities,
          backgroundColor: colors,
          borderRadius: 8,
          borderSkipped: false,
          maxBarThickness: 46
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          backgroundColor: "rgba(44, 30, 22, 0.92)",
          titleFont: { family: "'Pretendard', sans-serif", size: 13, weight: "700" },
          bodyFont: { family: "'Pretendard', sans-serif", size: 12 },
          padding: 12,
          cornerRadius: 8,
          callbacks: {
            label: function (context) {
              const qty = context.parsed.y;
              const idx = context.dataIndex;
              const rev = revenues[idx];
              return [
                ` 판매량: ${formatNumber(qty)} 잔`,
                ` 매출액: ${formatWon(rev)}`
              ];
            }
          }
        }
      },
      scales: {
        x: {
          grid: {
            display: false
          },
          ticks: {
            font: { family: "'Pretendard', sans-serif", size: 11, weight: "600" },
            color: "#4A3B32"
          }
        },
        y: {
          beginAtZero: true,
          grid: {
            color: "rgba(0, 0, 0, 0.05)"
          },
          ticks: {
            font: { family: "'Pretendard', sans-serif", size: 11 },
            color: "#7D6B5D",
            callback: function (val) {
              return val.toLocaleString() + "잔";
            }
          }
        }
      }
    }
  });
}

// 기능 ③ 요일별 평균 매출 표
function renderWeekdayTable(weekdayList, totalRevenue) {
  const tbody = document.getElementById("weekdayTableBody");
  if (!tbody) return;

  tbody.innerHTML = "";

  // 가장 높은 평균 매출 요일 찾기
  let maxAvgRev = 0;
  weekdayList.forEach(item => {
    if (item.avgRevenue > maxAvgRev) maxAvgRev = item.avgRevenue;
  });

  weekdayList.forEach(item => {
    const tr = document.createElement("tr");
    const isTop = item.avgRevenue === maxAvgRev;
    const isWeekend = item.day === "토" || item.day === "일";

    if (isTop) {
      tr.classList.add("highlight-row");
    }

    const badgeClass = isWeekend ? "badge-weekend" : "badge-weekday";
    const topBadge = isTop ? `<span class="badge-best">최고 매출 요일</span>` : "";

    tr.innerHTML = `
      <td>
        <span class="badge ${badgeClass}">${item.day}요일</span>
        ${topBadge}
      </td>
      <td class="text-center">${item.daysCount}회</td>
      <td class="text-right font-semibold">${formatWon(item.avgRevenue)}</td>
      <td class="text-right">${formatNumber(item.avgQty)}잔</td>
      <td class="text-right text-muted">${formatWon(item.totalRevenue)}</td>
      <td class="text-right">
        <div class="share-cell">
          <span>${item.revenueShare}%</span>
          <div class="share-bar-bg">
            <div class="share-bar-fill" style="width: ${Math.min(item.revenueShare * 4.5, 100)}%;"></div>
          </div>
        </div>
      </td>
    `;

    tbody.appendChild(tr);
  });
}
