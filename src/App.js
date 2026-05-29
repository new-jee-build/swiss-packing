import { useState } from "react";

const data = [
  {
    id: "top", label: "상의", icon: "👕", color: "#E1F5EE", textColor: "#085041",
    items: [
      { n: "반팔 티셔츠", note: "5장 — 면·기능성 혼합, 중간에 세탁 가능", must: true },
      { n: "긴팔 티셔츠", note: "3장 — 아침·저녁 레이어링", must: true },
      { n: "얇은 긴팔 셔츠", note: "2장 — 카페·레스토랑 외출용" },
      { n: "후드 맨투맨", note: "1장 — 도심 캐주얼" },
      { n: "니트 스웨터", note: "1장 — 고산지역 필수 방한", must: true },
      { n: "폴로 셔츠", note: "1장 — 고급 레스토랑·숙소 식당용" },
      { n: "기능성 내의 상의", note: "1장 — 3000m↑ 등산 베이스 레이어", must: true },
      { n: "민소매 탱크탑", note: "2장 — 더운 날 도심·실내" },
    ]
  },
  {
    id: "bottom", label: "하의", icon: "👖", color: "#EEEDFE", textColor: "#3C3489",
    items: [
      { n: "편한 긴바지 (치노/면)", note: "2장 — 이동·관광", must: true },
      { n: "트레킹 팬츠", note: "1장 — 속건·스트레치 소재", must: true },
      { n: "청바지", note: "1장 — 외출·저녁 식사용" },
      { n: "반바지", note: "2장 — 맑은 날 도심·가벼운 산책", must: true },
      { n: "기능성 내의 하의", note: "1장 — 고산 레이어", must: true },
      { n: "레깅스", note: "1장 — 하이킹·찬 날 속바지" },
    ]
  },
  {
    id: "outer", label: "아우터·레이어", icon: "🧥", color: "#E6F1FB", textColor: "#0C447C",
    items: [
      { n: "방수 쉘 재킷", note: "1장 — 반드시! 돌발비·바람 완벽 대비", must: true },
      { n: "경량 다운 재킷", note: "1장 — 고지대 10°C 이하 필수", must: true },
      { n: "다운 조끼", note: "1장 — 가벼운 보온 대안" },
      { n: "얇은 바람막이", note: "1장 — 급격한 기온 변화 대비", must: true },
      { n: "플리스 재킷", note: "1장 — 다운 대신 또는 추가 레이어" },
    ]
  },
  {
    id: "shoes", label: "신발·양말", icon: "👟", color: "#FAECE7", textColor: "#712B13",
    items: [
      { n: "방수 트레킹화", note: "1켤레 — 발목 지지 필수. 미리 신어서 길들이기", must: true },
      { n: "경량 스니커즈", note: "1켤레 — 도심 관광·가벼운 이동", must: true },
      { n: "샌들", note: "1켤레 — 숙소 실내·저녁 가볍게" },
      { n: "트레킹 양말 (울/기능성)", note: "5켤레 — 면 절대 금지, 물집 예방", must: true },
      { n: "얇은 일반 양말", note: "5켤레 — 도심 스니커즈용", must: true },
      { n: "슬리퍼", note: "1켤레 — 샤워 후 숙소 내부" },
    ]
  },
  {
    id: "under", label: "속옷·잠옷", icon: "🧦", color: "#FBEAF0", textColor: "#72243E",
    items: [
      { n: "속옷", note: "10–12장 — 여유 있게", must: true },
      { n: "스포츠 브라", note: "3–4장 — 하이킹용", must: true },
      { n: "일반 브라", note: "2장 — 외출용" },
      { n: "잠옷 세트", note: "2세트 — 편한 것", must: true },
      { n: "수영복", note: "1벌 — 호수 수영·온천 스파 이용 시" },
    ]
  },
  {
    id: "acc", label: "소품·액세서리", icon: "🕶️", color: "#FAEEDA", textColor: "#633806",
    items: [
      { n: "선글라스 (UV400)", note: "고도 높을수록 UV 심각하게 강함", must: true },
      { n: "챙 넓은 모자", note: "햇빛·비 이중 차단", must: true },
      { n: "얇은 장갑", note: "고산 체험 시 생각보다 추움", must: true },
      { n: "목도리 / 넥워머", note: "밤·고지대 바람 대비", must: true },
      { n: "당일 하이킹 배낭 (20–25L)", note: "물·간식·여벌옷 넣을 것", must: true },
      { n: "접이식 우산", note: "방수 재킷 있으면 선택" },
      { n: "트레킹 폴", note: "하이킹 강도 높을 때 무릎 보호" },
      { n: "선글라스 케이스", note: "렌즈 보호" },
    ]
  },
  {
    id: "tech", label: "전자기기·충전", icon: "📱", color: "#EAF3DE", textColor: "#27500A",
    items: [
      { n: "스마트폰", note: "필수 중의 필수", must: true },
      { n: "보조배터리 (10000mAh↑)", note: "하이킹 중 방전 주의", must: true },
      { n: "충전 케이블 (여분 포함)", note: "USB-C / 라이트닝", must: true },
      { n: "스위스 전용 어댑터 (Type J)", note: "유럽 공통 어댑터와 다름! 꼭 확인", must: true },
      { n: "멀티탭 (소형)", note: "어댑터 1개로 여러 기기 동시 충전" },
      { n: "카메라", note: "원하는 경우" },
      { n: "여분 메모리카드", note: "카메라 사용 시" },
      { n: "이어폰 / 노이즈캔슬링 헤드폰", note: "장거리 비행·기차", must: true },
    ]
  },
  {
    id: "toiletry", label: "세면·위생", icon: "🧴", color: "#F1EFE8", textColor: "#444441",
    items: [
      { n: "선크림 SPF50+", note: "고산 자외선 매우 강함, 넉넉히", must: true },
      { n: "립밤 (SPF 포함)", note: "건조하고 자외선 강한 환경", must: true },
      { n: "보습 크림 (소용량)", note: "건조한 산악 기후", must: true },
      { n: "세안 클렌저", note: "여행용 소용량", must: true },
      { n: "샴푸·컨디셔너", note: "소형 여행용", must: true },
      { n: "치약·칫솔", note: "여행용", must: true },
      { n: "면도기·면도 용품", note: "필요한 경우" },
      { n: "생리용품", note: "해당되는 경우, 충분히" },
      { n: "방충제", note: "호수·숲 지역 6월 모기", must: true },
      { n: "물티슈", note: "하이킹 중 세안 대용", must: true },
      { n: "핸드 새니타이저", note: "소용량 여러 개", must: true },
      { n: "귀이개·손톱깎이", note: "소형 여행용 세트" },
      { n: "헤어 드라이어", note: "대부분 숙소 구비, 없으면 소형" },
    ]
  },
  {
    id: "med", label: "상비약·건강", icon: "💊", color: "#FCEBEB", textColor: "#791F1F",
    items: [
      { n: "두통약 (타이레놀 등)", note: "피로·고산 두통 대비", must: true },
      { n: "소화제·위장약", note: "음식 변화 대비", must: true },
      { n: "지사제", note: "기본 필수", must: true },
      { n: "알레르기약 (항히스타민)", note: "꽃가루 시즌", must: true },
      { n: "밴드·상처 세트", note: "하이킹 찰과상", must: true },
      { n: "근육통 파스·젤", note: "하이킹 후 무릎·종아리", must: true },
      { n: "발 물집 방지 테이프", note: "트레킹 전 발 약한 부위에", must: true },
      { n: "고산병 약 (다이아목스)", note: "3000m↑ 일정 있으면 출발 전 의사 처방", must: true },
      { n: "개인 처방약", note: "본인 지병 약 넉넉히", must: true },
      { n: "멀미약", note: "구불구불 산악 도로 대비" },
      { n: "눈 건조 안약", note: "고산 눈 건조 대비" },
    ]
  },
  {
    id: "doc", label: "서류·결제", icon: "📄", color: "#F5C4B3", textColor: "#4A1B0C",
    items: [
      { n: "여권 (유효기간 6개월↑)", note: "사본 따로 보관, 핸드폰 사진도 찍기", must: true },
      { n: "항공권 확인서", note: "출력본 + 핸드폰 저장", must: true },
      { n: "숙소 예약 확인서 전부", note: "오프라인 저장 또는 출력", must: true },
      { n: "여행자 보험 서류", note: "반드시 가입! 스위스 의료비 매우 비쌈", must: true },
      { n: "국제 신용카드", note: "Visa·Mastercard 최소 2장", must: true },
      { n: "현금 (CHF 스위스 프랑)", note: "산장·소도시 현금 필수. CHF 300↑", must: true },
      { n: "체크카드 (해외 출금용)", note: "현지 ATM 인출 대비", must: true },
      { n: "국제운전면허증", note: "렌트카 이용 시" },
      { n: "Swiss Travel Pass", note: "미리 구매 시 할인, 대중교통 무제한" },
      { n: "여행 일정표", note: "오프라인 저장 또는 출력본", must: true },
      { n: "긴급 연락처 메모", note: "대사관·보험사·가족 번호", must: true },
    ]
  },
  {
    id: "bag", label: "짐 정리·편의", icon: "🧳", color: "#D3D1C7", textColor: "#2C2C2A",
    items: [
      { n: "캐리어 (위탁 1 + 기내 1)", note: "2주 → 위탁 1개 + 기내 1개 권장", must: true },
      { n: "캐리어 잠금장치 (TSA)", note: "기차 선반 도난 주의", must: true },
      { n: "압축 팩 세트", note: "옷 부피 절반으로 줄이기", must: true },
      { n: "지퍼백 (대·중·소)", note: "젖은 옷·액체류·약 분리", must: true },
      { n: "접이식 에코백", note: "장보기·부피 초과 짐", must: true },
      { n: "세탁 세제 시트", note: "숙소 코인세탁 또는 손빨래용", must: true },
      { n: "목 베개", note: "비행·기차 장거리 이동" },
      { n: "귀마개·안대", note: "숙소 수면질 향상" },
      { n: "빨랫줄 (소형)", note: "실내 건조 시 유용" },
      { n: "캐리어 커버", note: "우천 시 짐 보호" },
    ]
  },
];

export default function App() {
  const [checked, setChecked] = useState({});
  const [filter, setFilter] = useState("all");
  const [openSections, setOpenSections] = useState(() => {
    const o = {};
    data.forEach(s => { o[s.id] = true; });
    return o;
  });

  const total = data.reduce((s, sec) => s + sec.items.length, 0);
  const done = Object.values(checked).filter(Boolean).length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  function toggle(key) {
    setChecked(prev => ({ ...prev, [key]: !prev[key] }));
  }

  function toggleSection(id) {
    setOpenSections(prev => ({ ...prev, [id]: !prev[id] }));
  }

  function visibleItems(sec) {
    return sec.items.filter((item, i) => {
      const key = sec.id + "-" + i;
      if (filter === "must") return item.must;
      if (filter === "done") return !!checked[key];
      if (filter === "todo") return !checked[key];
      return true;
    });
  }

  const filters = [
    { id: "all", label: "전체" },
    { id: "must", label: "필수만" },
    { id: "done", label: "챙긴 것" },
    { id: "todo", label: "안 챙긴 것" },
  ];

  return (
    <div style={{ fontFamily: "'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif", maxWidth: 600, margin: "0 auto", padding: "16px 12px 40px", background: "#fff", minHeight: "100vh" }}>

      {/* Header */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 20, fontWeight: 700, color: "#1a1a1a", marginBottom: 4 }}>🇨🇭 스위스 2주 짐 목록</div>
        <div style={{ fontSize: 13, color: "#888" }}>6월 · 낮 18–24°C · 밤 8–13°C · 고산 UV 강함</div>
      </div>

      {/* Progress */}
      <div style={{ background: "#f5f5f5", borderRadius: 12, padding: "12px 14px", marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: "#1a1a1a" }}>진행률</span>
          <span style={{ fontSize: 13, fontWeight: 700, color: pct === 100 ? "#16a34a" : "#2563eb" }}>{done} / {total} ({pct}%)</span>
        </div>
        <div style={{ height: 6, background: "#e0e0e0", borderRadius: 3, overflow: "hidden" }}>
          <div style={{ height: "100%", width: pct + "%", background: pct === 100 ? "#16a34a" : "#2563eb", borderRadius: 3, transition: "width 0.3s" }} />
        </div>
      </div>

      {/* Filter pills */}
      <div style={{ display: "flex", gap: 6, marginBottom: 20, flexWrap: "wrap" }}>
        {filters.map(f => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            style={{
              padding: "6px 14px", borderRadius: 20, fontSize: 13, border: "1px solid",
              borderColor: filter === f.id ? "#2563eb" : "#e0e0e0",
              background: filter === f.id ? "#2563eb" : "#fff",
              color: filter === f.id ? "#fff" : "#555",
              fontWeight: filter === f.id ? 600 : 400,
              cursor: "pointer"
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Sections */}
      {data.map(sec => {
        const vis = visibleItems(sec);
        const secDone = sec.items.filter((_, i) => !!checked[sec.id + "-" + i]).length;
        if (vis.length === 0) return null;
        const isOpen = openSections[sec.id];

        return (
          <div key={sec.id} style={{ marginBottom: 12, border: "1px solid #ebebeb", borderRadius: 14, overflow: "hidden" }}>
            {/* Section header */}
            <div
              onClick={() => toggleSection(sec.id)}
              style={{
                display: "flex", alignItems: "center", gap: 10, padding: "12px 14px",
                background: sec.color, cursor: "pointer"
              }}
            >
              <span style={{ fontSize: 20 }}>{sec.icon}</span>
              <span style={{ fontSize: 15, fontWeight: 700, color: sec.textColor, flex: 1 }}>{sec.label}</span>
              <span style={{ fontSize: 12, color: sec.textColor, opacity: 0.8, marginRight: 6 }}>
                {secDone}/{sec.items.length}
              </span>
              <span style={{ fontSize: 12, color: sec.textColor, opacity: 0.7 }}>{isOpen ? "▲" : "▼"}</span>
            </div>

            {/* Items */}
            {isOpen && (
              <div>
                {vis.map((item, vi) => {
                  const origIdx = sec.items.indexOf(item);
                  const key = sec.id + "-" + origIdx;
                  const isDone = !!checked[key];
                  return (
                    <div
                      key={key}
                      onClick={() => toggle(key)}
                      style={{
                        display: "flex", alignItems: "flex-start", gap: 12, padding: "11px 14px",
                        borderTop: vi > 0 ? "1px solid #f0f0f0" : "1px solid #ebebeb",
                        background: isDone ? "#f9fafb" : "#fff",
                        cursor: "pointer"
                      }}
                    >
                      {/* Checkbox */}
                      <div style={{
                        width: 20, height: 20, borderRadius: 6, flexShrink: 0, marginTop: 1,
                        border: isDone ? "none" : "1.5px solid #d0d0d0",
                        background: isDone ? "#16a34a" : "transparent",
                        display: "flex", alignItems: "center", justifyContent: "center"
                      }}>
                        {isDone && <span style={{ color: "#fff", fontSize: 12, fontWeight: 700 }}>✓</span>}
                      </div>

                      {/* Text */}
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                          <span style={{
                            fontSize: 14, fontWeight: 600,
                            color: isDone ? "#aaa" : "#1a1a1a",
                            textDecoration: isDone ? "line-through" : "none"
                          }}>{item.n}</span>
                          {item.must && (
                            <span style={{
                              fontSize: 10, fontWeight: 700, padding: "1px 6px",
                              borderRadius: 10, background: "#fee2e2", color: "#b91c1c"
                            }}>필수</span>
                          )}
                        </div>
                        <div style={{ fontSize: 12, color: isDone ? "#bbb" : "#888", marginTop: 2 }}>{item.note}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}

      {pct === 100 && (
        <div style={{ textAlign: "center", padding: "20px 0", fontSize: 15, color: "#16a34a", fontWeight: 700 }}>
          🎉 짐 다 챙겼어요! 좋은 여행 되세요!
        </div>
      )}
    </div>
  );
}
