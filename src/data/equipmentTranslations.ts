import {Language} from './translations';

export type EquipmentGroup = 'standard' | 'avionics' | 'additional';

export interface LocalizedSpecRow {
  category: Record<Language, string>;
  itemTitle: Record<Language, string>;
  itemEn: string;
  imperial: Record<Language, string>;
  metric: Record<Language, string>;
  supplement: Record<Language, string>;
}

export const LOCALIZED_SPEC_ROWS: LocalizedSpecRow[] = [
  {
    category: {ko: '추진 계통', zh: '动力装置', en: 'Powerplant'},
    itemTitle: {ko: '엔진', zh: '发动机', en: 'Engine'},
    itemEn: 'Engine',
    imperial: {
      ko: '(2) Lycoming IO-360-B1G6 · 각 180 hp',
      zh: '(2) Lycoming IO-360-B1G6 · 单台 180 hp',
      en: '(2) Lycoming IO-360-B1G6 · 180 hp each',
    },
    metric: {
      ko: '(2) Lycoming IO-360-B1G6 · 각 180마력',
      zh: '(2) Lycoming IO-360-B1G6 · 每台 180 马力',
      en: '(2) Lycoming IO-360-B1G6 · 180 hp each',
    },
    supplement: {
      ko: '수평대향 4기통 연료분사식, 정격(Flat-Rated) 180마력 × 2',
      zh: '水平对置四缸燃油喷射活塞发动机，额定功率 180 hp × 2',
      en: 'Horizontally opposed 4-cylinder fuel-injected, flat-rated at 180 hp each',
    },
  },
  {
    category: {ko: '추진 계통', zh: '动力装置', en: 'Propeller'},
    itemTitle: {ko: '프로펠러', zh: '螺旋桨', en: 'Propeller'},
    itemEn: 'Propeller',
    imperial: {
      ko: 'Hartzell Scimitar 2-Blade',
      zh: 'Hartzell Scimitar 双叶螺旋桨',
      en: 'Hartzell Scimitar 2-Blade',
    },
    metric: {
      ko: 'Hartzell Scimitar 2엽 정속·완전 페더링',
      zh: 'Hartzell Scimitar 2叶恒速·全顺桨',
      en: 'Constant Speed | Full Feathering',
    },
    supplement: {
      ko: 'Constant Speed | Full Feathering (질소 압력·원심추 페더링)',
      zh: '恒速变距 · 完全顺桨（氮气压力与离心配重回顺桨）',
      en: 'Constant Speed | Full Feathering (nitrogen charge + centrifugal latch pins)',
    },
  },
  {
    category: {ko: '기체 치수', zh: '外形尺寸', en: 'Dimensions'},
    itemTitle: {ko: '날개 길이 (전폭)', zh: '翼展', en: 'Wingspan'},
    itemEn: 'Wingspan',
    imperial: {ko: '38.6 ft', zh: '38.6 ft', en: '38.6 ft'},
    metric: {ko: '11.8 m', zh: '11.8 m', en: '11.8 m'},
    supplement: {
      ko: '저익(Low-wing) 구조, 양측 날개 내부 연료 탱크 수납',
      zh: '下单翼布局，左右机翼内设整体/囊式燃油箱',
      en: 'Low-wing aluminum structure housing internal wing fuel cells',
    },
  },
  {
    category: {ko: '기체 치수', zh: '外形尺寸', en: 'Dimensions'},
    itemTitle: {ko: '기체 높이 (전고)', zh: '机高', en: 'Height'},
    itemEn: 'Height',
    imperial: {ko: '8.5 ft', zh: '8.5 ft', en: '8.5 ft'},
    metric: {ko: '2.6 m', zh: '2.6 m', en: '2.6 m'},
    supplement: {
      ko: '프로펠러 후류 간섭을 피한 T-Tail 수직·수평 미익 구성',
      zh: '采用 T-Tail 布局，水平尾翼置于垂直尾翼顶端以避开滑流',
      en: 'T-Tail vertical & horizontal stabilizer clear of propeller slipstream',
    },
  },
  {
    category: {ko: '기체 치수', zh: '外形尺寸', en: 'Dimensions'},
    itemTitle: {ko: '기체 길이 (전장)', zh: '机长', en: 'Length'},
    itemEn: 'Length',
    imperial: {ko: '27.6 ft', zh: '27.6 ft', en: '27.6 ft'},
    metric: {ko: '8.4 m', zh: '8.4 m', en: '27.6 ft / 8.4 m'},
    supplement: {
      ko: '전후 4인 탑승 캐빈 및 전방 노즈 수하물·장비 베이',
      zh: '四座前后排客舱布局，配备机鼻设备/行李舱',
      en: 'Four-place cabin with nose avionics/heater compartment and rear baggage area',
    },
  },
  {
    category: {ko: '연료 계통', zh: '燃油容量', en: 'Fuel Capacity'},
    itemTitle: {ko: '사용 가능 연료', zh: '可用燃油容量', en: 'Usable Fuel'},
    itemEn: 'Usable Fuel',
    imperial: {ko: '108 US gal', zh: '108 US gal', en: '108 US gal'},
    metric: {ko: '409 L', zh: '409 L', en: '409 L'},
    supplement: {
      ko: '100LL 항공유(6 lb/gal) 기준 약 648 lb (294 kg) 탑재 가능',
      zh: '按 100LL 航空汽油（6 lb/gal）折合满油重量约 648 lb（294 kg）',
      en: 'Approx. 648 lb (294 kg) of 100LL Avgas at standard 6.0 lb/gal density',
    },
  },
  {
    category: {ko: '중량 한계', zh: '重量限制', en: 'Weights'},
    itemTitle: {ko: '최대 램프 중량', zh: '最大停机坪重量', en: 'Maximum Ramp Weight'},
    itemEn: 'Maximum Ramp Weight',
    imperial: {ko: '3,816 lb', zh: '3,816 lb', en: '3,816 lb'},
    metric: {ko: '1,731 kg', zh: '1,731 kg', en: '1,731 kg'},
    supplement: {
      ko: '지상 활주·시동 연료 소모(16 lb) 포함 최대 중량',
      zh: '包含地面开车及滑行燃油消耗（16 lb）的最大停机坪总重',
      en: 'Includes 16 lb standard allowance for engine start, run-up, and taxi',
    },
  },
  {
    category: {ko: '중량 한계', zh: '重量限制', en: 'Weights'},
    itemTitle: {ko: '최대 이륙 중량', zh: '最大起飞重量', en: 'Maximum Takeoff Weight'},
    itemEn: 'Maximum Takeoff Weight',
    imperial: {ko: '3,800 lb', zh: '3,800 lb', en: '3,800 lb'},
    metric: {ko: '1,724 kg', zh: '1,724 kg', en: '1,724 kg'},
    supplement: {
      ko: 'Normal Category 운용 한계 중량',
      zh: '正常类（Normal Category）认证最大起飞总重',
      en: 'Certified Normal Category maximum takeoff weight limit',
    },
  },
  {
    category: {ko: '중량 한계', zh: '重量限制', en: 'Weights'},
    itemTitle: {ko: '표준 공허 중량', zh: '标准空重', en: 'Standard Empty Weight'},
    itemEn: 'Standard Empty Weight',
    imperial: {ko: '2,354 lb', zh: '2,354 lb', en: '2,354 lb'},
    metric: {ko: '1,068 kg', zh: '1,068 kg', en: '1,068 kg'},
    supplement: {
      ko: '표준 항공전자 및 불가용 연료·오일 포함 기준',
      zh: '含标准航电设备、不可用燃油及满滑油基准',
      en: 'Includes standard avionics, unusable fuel, and full operating fluids',
    },
  },
  {
    category: {ko: '중량 한계', zh: '重量限制', en: 'Weights'},
    itemTitle: {ko: '표준 유효 탑재량', zh: '标准有效载荷', en: 'Standard Useful Load'},
    itemEn: 'Standard Useful Load',
    imperial: {ko: '1,462 lb', zh: '1,462 lb', en: '1,462 lb'},
    metric: {ko: '663 kg', zh: '663 kg', en: '663 kg'},
    supplement: {
      ko: '최대 램프 중량(3,816 lb) − 표준 공허 중량(2,354 lb)',
      zh: '最大停机坪重量（3,816 lb）− 标准空重（2,354 lb）',
      en: 'Calculated as Maximum Ramp Weight (3,816 lb) minus Standard Empty Weight (2,354 lb)',
    },
  },
];

export interface LocalizedEquipmentItem {
  id: string;
  group: EquipmentGroup;
  nameEn: string;
  name: Record<Language, string>;
  description: Record<Language, string>;
  tag: Record<Language, string>;
}

export const LOCALIZED_EQUIPMENT_ITEMS: LocalizedEquipmentItem[] = [
  // Standard Features (14)
  {
    id: 'std-1',
    group: 'standard',
    nameEn: 'Garmin G1000 NXi Avionics Suite',
    name: {
      ko: 'Garmin G1000 NXi 통합 항공전자 시스템',
      zh: 'Garmin G1000 NXi 综合航电系统',
      en: 'Garmin G1000 NXi Avionics Suite',
    },
    description: {
      ko: '고속 프로세서와 고해상도 디스플레이를 탑재한 최신 세대 통합 글래스 콕핏 아키텍처.',
      zh: '配备高速处理器与高分辨率显示屏的新一代集成玻璃座舱架构。',
      en: 'Next-generation integrated glass flight deck featuring faster processors and crisp high-brightness displays.',
    },
    tag: {ko: '비행계기', zh: '航电核心', en: 'Avionics'},
  },
  {
    id: 'std-2',
    group: 'standard',
    nameEn: 'Single 10.4" GDU™ 1050 PFD',
    name: {
      ko: '10.4인치 GDU™ 1050 주 비행 시현기(PFD)',
      zh: '10.4 英寸 GDU™ 1050 主飞行显示器 (PFD)',
      en: 'Single 10.4" GDU™ 1050 PFD',
    },
    description: {
      ko: '조종석 좌측에 배치되어 자세, 대기속도, 고도, 방위 및 비행경로를 직관적으로 표시.',
      zh: '位于驾驶舱左侧，集中显示飞机姿态、空速、气压高度、航向及飞行指引信息。',
      en: 'Left-side primary flight display presenting attitude, airspeed/altitude tapes, VSI, and HSI.',
    },
    tag: {ko: '디스플레이', zh: '主显示器', en: 'Display'},
  },
  {
    id: 'std-3',
    group: 'standard',
    nameEn: 'Single 10.4" GDU 1050 MFD',
    name: {
      ko: '10.4인치 GDU 1050 다기능 시현기(MFD)',
      zh: '10.4 英寸 GDU 1050 多功能显示器 (MFD)',
      en: 'Single 10.4" GDU 1050 MFD',
    },
    description: {
      ko: '이동 지도, 쌍발 엔진 계기(EIS), 연료 계산, 체크리스트 및 항로 계획을 통합 관리.',
      zh: '集成移动地图、双发发动机指示 (EIS)、燃油管理、电子检查单及航路规划。',
      en: 'Multi-function display integrating moving map, twin Engine Indication System (EIS), and flight planning.',
    },
    tag: {ko: '디스플레이', zh: '多功能屏', en: 'Display'},
  },
  {
    id: 'std-4',
    group: 'standard',
    nameEn: 'Garmin FliteCharts',
    name: {
      ko: 'Garmin FliteCharts 전자 공항·절차 차트',
      zh: 'Garmin FliteCharts 电子航图',
      en: 'Garmin FliteCharts',
    },
    description: {
      ko: 'MFD 화면에서 계기 접근 절차(IAP), SID/STAR 및 공항 도면을 즉시 조회.',
      zh: '在 MFD 上直接调阅仪表进近图 (IAP)、标准离场/进场程序及机场平面图。',
      en: 'Digital terminal procedure charts (IAP, SID, STAR, airport diagrams) viewable directly on MFD.',
    },
    tag: {ko: '항법', zh: '电子航图', en: 'Navigation'},
  },
  {
    id: 'std-5',
    group: 'standard',
    nameEn: 'Garmin SafeTaxi®',
    name: {
      ko: 'Garmin SafeTaxi® 활주로·유도로 안내',
      zh: 'Garmin SafeTaxi® 机场地面滑行引导',
      en: 'Garmin SafeTaxi®',
    },
    description: {
      ko: '공항 지상 활주 중 유도로 명칭, 정지선 및 기체 위치를 지도에 실시간 중첩 표기.',
      zh: '在机场地面滑行时实时叠加跑道、滑行道编号、等待位置线及本机精确位置。',
      en: 'Georeferenced airport diagrams displaying taxiways, hold-short lines, and aircraft position during ground ops.',
    },
    tag: {ko: '지상안전', zh: '滑行安全', en: 'Surface'},
  },
  {
    id: 'std-6',
    group: 'standard',
    nameEn: 'GMA™ 1360 Digital Audio Panel',
    name: {
      ko: 'GMA™ 1360 디지털 오디오 패널',
      zh: 'GMA™ 1360 数字音频控制面板',
      en: 'GMA™ 1360 Digital Audio Panel',
    },
    description: {
      ko: '듀얼 GDU 중앙에 위치하며 COM/NAV 오디오 분리, 3D 오디오 및 인터콤 제어 제공.',
      zh: '安装于双屏中央，提供 COM/NAV 音频分配、3D 音效及教员-学员内话隔离控制。',
      en: 'Center-mounted digital audio controller with split COM/NAV selection and crew intercom isolation.',
    },
    tag: {ko: '통신', zh: '音频通信', en: 'Audio'},
  },
  {
    id: 'std-7',
    group: 'standard',
    nameEn: 'GTX™ 345R Transponder (ADS-B In & Out)',
    name: {
      ko: 'GTX™ 345R 트랜스폰더 (ADS-B 송수신)',
      zh: 'GTX™ 345R 应答机 (支持 ADS-B 收发)',
      en: 'GTX™ 345R Transponder (ADS-B In & Out)',
    },
    description: {
      ko: '국제 공역 규정에 부합하는 ADS-B Out 송신 및 주변 항적·기상 수신(In) 기본 지원.',
      zh: '出厂即满足空域 ADS-B Out 播发规范，并支持接收周边交通态势与气象广播 (ADS-B In)。',
      en: 'Remote transponder providing compliant ADS-B Out transmission and dual-link ADS-B In traffic/weather.',
    },
    tag: {ko: '감시/항적', zh: '空域监视', en: 'Surveillance'},
  },
  {
    id: 'std-8',
    group: 'standard',
    nameEn: 'Garmin G5 Standby',
    name: {
      ko: 'Garmin G5 전자식 예비 비행 계기',
      zh: 'Garmin G5 独立电子备用仪表',
      en: 'Garmin G5 Standby',
    },
    description: {
      ko: '주 디스플레이 계통과 독립된 배터리·센서로 작동하는 전자식 백업 자세·고도·속도계.',
      zh: '配备独立航姿传感器与内置备用电池的固态电子备份仪表，确保主系统失电时的飞行安全。',
      en: 'Solid-state standby attitude, airspeed, and altitude instrument with independent backup battery.',
    },
    tag: {ko: '이중화', zh: '冗余备份', en: 'Standby'},
  },
  {
    id: 'std-9',
    group: 'standard',
    nameEn: 'USB Charging Ports',
    name: {
      ko: '조종석 USB 충전 포트',
      zh: '驾驶舱 USB 充电接口',
      en: 'USB Charging Ports',
    },
    description: {
      ko: 'EFB(전자비행정보) 태블릿 및 휴대용 항공 장비의 안정적 전원 공급을 위한 패널 포트.',
      zh: '为电子飞行包 (EFB) 平板电脑及便携式航空设备提供稳定机载供电。',
      en: 'Panel-mounted USB ports for reliable cockpit power to EFB tablets and portable electronics.',
    },
    tag: {ko: '편의', zh: '座舱供电', en: 'Utility'},
  },
  {
    id: 'std-10',
    group: 'standard',
    nameEn: 'CO Detector',
    name: {
      ko: '일산화탄소(CO) 감지기',
      zh: '一氧化碳 (CO) 浓度探测器',
      en: 'CO Detector',
    },
    description: {
      ko: '캐빈 난방 계통 이상 등으로 인한 일산화탄소 유입 시 즉시 경보를 발하는 안전 장치.',
      zh: '实时监测客舱内一氧化碳浓度，出现异常时立即发出告警以保障乘员安全。',
      en: 'Integrated cockpit carbon monoxide sensor providing immediate warning of cabin CO presence.',
    },
    tag: {ko: '안전', zh: '座舱安全', en: 'Safety'},
  },
  {
    id: 'std-11',
    group: 'standard',
    nameEn: 'Cockpit Stowage Pouches',
    name: {
      ko: '조종석 측면 수납 포켓',
      zh: '驾驶舱侧壁储物袋',
      en: 'Cockpit Stowage Pouches',
    },
    description: {
      ko: '차트, 체크리스트, 헤드셋 어댑터 등 훈련 필수 소지품을 수납하는 측면 파우치.',
      zh: '便于前排机组有序存放纸质航图、检查单、手电及耳机配件的侧壁收纳袋。',
      en: 'Dedicated side stowage pouches for checklists, charts, flashlights, and training essentials.',
    },
    tag: {ko: '객실', zh: '内饰收纳', en: 'Cabin'},
  },
  {
    id: 'std-12',
    group: 'standard',
    nameEn: 'Overhead Air Distribution Blower Fan',
    name: {
      ko: '오버헤드 공기 순환 송풍 팬',
      zh: '顶部客舱空气循环鼓风机',
      en: 'Overhead Air Distribution Blower Fan',
    },
    description: {
      ko: '지상 활주 및 순항 중 객실 상부 덕트를 통해 냉·외기를 균일하게 분배하는 송풍 시스템.',
      zh: '在地面滑行及巡航期间通过顶部风道均匀分配通风气流，提升座舱舒适度。',
      en: 'Overhead ventilation blower distributing fresh airflow evenly across front and rear seats.',
    },
    tag: {ko: '공조', zh: '通风系统', en: 'Ventilation'},
  },
  {
    id: 'std-13',
    group: 'standard',
    nameEn: 'School Exterior Scheme with Two Vinyl Trim Colors and Logo',
    name: {
      ko: '비행학교 전용 외장 도장 및 2색 트림·로고',
      zh: '航校专属机身涂装（双色拉花与徽标）',
      en: 'School Exterior Scheme with Two Vinyl Trim Colors and Logo',
    },
    description: {
      ko: '훈련 기관의 브랜딩에 맞춘 2가지 비닐 트림 컬러 및 동체 로고 적용 패키지.',
      zh: '支持根据飞行学院或培训机构品牌定制双色乙烯基饰条与机徽涂装。',
      en: 'Fleet-ready exterior scheme finished with two custom vinyl trim colors and academy logo.',
    },
    tag: {ko: '외관', zh: '机身涂装', en: 'Exterior'},
  },
  {
    id: 'std-14',
    group: 'standard',
    nameEn: 'LED Wing Tip Recognition & Tail Strobe Lights',
    name: {
      ko: 'LED 윙팁 식별등 및 미익 스트로브 라이트',
      zh: 'LED 翼尖识别灯与尾翼频闪防撞灯',
      en: 'LED Wing Tip Recognition & Tail Strobe Lights',
    },
    description: {
      ko: '수명이 길고 소비전력이 낮은 고휘도 LED 기반 시인성 향상 등화 계통.',
      zh: '低功耗、长寿命的高亮度 LED 外部照明系统，显著提升昼夜飞行可见度。',
      en: 'High-intensity, low-draw LED wingtip recognition and tail strobe lighting for enhanced conspicuity.',
    },
    tag: {ko: '등화', zh: '外部照明', en: 'Lighting'},
  },

  // Avionics Equipment Options (13)
  {
    id: 'avi-1',
    group: 'avionics',
    nameEn: 'Enhanced AFCS Enablement',
    name: {
      ko: '고급 자동비행 제어(Enhanced AFCS) 활성화',
      zh: '增强型自动飞行控制 (Enhanced AFCS)',
      en: 'Enhanced AFCS Enablement',
    },
    description: {
      ko: '비행 포락선 보호(ESP), 저속/고속 보호 및 수평 복귀(LVL) 등 안전 보조 기능 활성화.',
      zh: '激活电子稳定与包线保护 (ESP)、高低速保护及一键改平 (LVL) 等主动安全功能。',
      en: 'Unlocks Electronic Stability & Protection (ESP), underspeed/overspeed protection, and LVL mode.',
    },
    tag: {ko: '자동비행', zh: '自动飞控', en: 'AFCS'},
  },
  {
    id: 'avi-2',
    group: 'avionics',
    nameEn: 'Jeppesen ChartView',
    name: {
      ko: 'Jeppesen ChartView 연동',
      zh: 'Jeppesen ChartView 杰普逊航图',
      en: 'Jeppesen ChartView',
    },
    description: {
      ko: '국제 상용 조종사 표준인 Jeppesen 전자 차트를 MFD 화면에 지오레퍼런싱으로 표시.',
      zh: '支持在 MFD 上叠加显示全球航司通用的杰普逊 (Jeppesen) 地理定位电子航图。',
      en: 'Integrates georeferenced Jeppesen electronic terminal charts onto the GDU 1050 MFD.',
    },
    tag: {ko: '항법차트', zh: '航图选装', en: 'Charts'},
  },
  {
    id: 'avi-3',
    group: 'avionics',
    nameEn: 'SVT™ - Garmin Synthetic Vision',
    name: {
      ko: 'SVT™ 가민 합성 시현(Synthetic Vision)',
      zh: 'SVT™ 佳明三维合成视景系统',
      en: 'SVT™ - Garmin Synthetic Vision',
    },
    description: {
      ko: '야간·계기비행 시 지형, 장애물, 활주로 및 비행 경로 마커를 PFD에 3D 가상 지형으로 구현.',
      zh: '在夜间或仪表气象条件下，将三维地形、障碍物、跑道及飞行路径矢量实时渲染至 PFD。',
      en: '3D virtual terrain, obstacle, runway, and flight-path marker overlay rendered on the PFD.',
    },
    tag: {ko: '시각보조', zh: '合成视景', en: 'Vision'},
  },
  {
    id: 'avi-4',
    group: 'avionics',
    nameEn: 'Terrain Awareness and Warning System (TAWS-B)',
    name: {
      ko: '지형 인지 및 경보 장치 (TAWS-B)',
      zh: '地形感知与告警系统 (TAWS-B)',
      en: 'Terrain Awareness and Warning System (TAWS-B)',
    },
    description: {
      ko: '지형 충돌 위험 및 과도한 강하율 발생 시 시각·음성 경고를 제공하는 Class B TAWS.',
      zh: '具备前视地形防撞与过大下降率语音/视觉告警功能的 B 级地形告警系统。',
      en: 'Class B terrain alerting providing aural and visual warnings for terrain proximity and sink rate.',
    },
    tag: {ko: '지형경보', zh: '地形告警', en: 'Safety'},
  },
  {
    id: 'avi-5',
    group: 'avionics',
    nameEn: 'Flight Stream 510',
    name: {
      ko: 'Flight Stream 510 무선 조종석 연동',
      zh: 'Flight Stream 510 无线座舱网关',
      en: 'Flight Stream 510',
    },
    description: {
      ko: 'SD 카드 슬롯 기반 Wi-Fi/Bluetooth 게이트웨이로 ForeFlight·Garmin Pilot과 비행계획 양방향 전송.',
      zh: '基于 SD 卡槽的 Wi-Fi/蓝牙无线网关，支持与 ForeFlight 或 Garmin Pilot 双向同步航路及数据库。',
      en: 'Wireless Wi-Fi/Bluetooth SD gateway for two-way flight plan transfer with ForeFlight and Garmin Pilot.',
    },
    tag: {ko: '무선연동', zh: '无线互联', en: 'Connectivity'},
  },
  {
    id: 'avi-6',
    group: 'avionics',
    nameEn: 'GTS™ 800 Traffic Advisory System',
    name: {
      ko: 'GTS™ 800 능동 항적 경보 시스템(TAS)',
      zh: 'GTS™ 800 主动空中交通咨询系统 (TAS)',
      en: 'GTS™ 800 Traffic Advisory System',
    },
    description: {
      ko: 'ADS-B 미장착 항공기의 트랜스폰더 신호까지 능동 질문하여 잠재적 공중 충돌 위험을 탐지.',
      zh: '主动询问周边航空器应答机信号，即便对方未安装 ADS-B 也可及时识别碰撞风险。',
      en: 'Active traffic interrogation system detecting nearby transponder-equipped aircraft independently of ADS-B.',
    },
    tag: {ko: '항적경보', zh: '防撞咨询', en: 'Traffic'},
  },
  {
    id: 'avi-7',
    group: 'avionics',
    nameEn: 'GFC™ 700 Autopilot',
    name: {
      ko: 'GFC™ 700 디지털 자동조종장치',
      zh: 'GFC™ 700 全数字自动驾驶仪',
      en: 'GFC™ 700 Autopilot',
    },
    description: {
      ko: 'G1000 NXi와 완벽히 통합된 2축(피치·롤) 및 요 댐퍼 지원 정밀 디지털 오토파일럿.',
      zh: '与 G1000 NXi 深度集成的精密双轴数字自动驾驶仪，支持航向、导航及垂直速度/进近耦合。',
      en: 'Fully integrated digital dual-axis autopilot engineered specifically for the G1000 NXi platform.',
    },
    tag: {ko: '자동조종', zh: '自动驾驶', en: 'Autopilot'},
  },
  {
    id: 'avi-8',
    group: 'avionics',
    nameEn: 'GDL® 69A SXM® Satellite Radio / Weather',
    name: {
      ko: 'GDL® 69A SXM® 위성 기상·오디오 수신기',
      zh: 'GDL® 69A SXM® 卫星气象与音频接收机',
      en: 'GDL® 69A SXM® Satellite Radio / Weather',
    },
    description: {
      ko: '북미 권역 SiriusXM 위성 기상 레이더(NEXRAD), METAR/TAF 및 위성 오디오 수신.',
      zh: '接收 SiriusXM 卫星气象雷达图 (NEXRAD)、机场实况/预报及机载音频广播。',
      en: 'Receives SiriusXM Aviation satellite weather (NEXRAD, METAR/TAF) and digital audio programming.',
    },
    tag: {ko: '기상', zh: '卫星气象', en: 'Weather'},
  },
  {
    id: 'avi-9',
    group: 'avionics',
    nameEn: 'FlightCom - Rear Seat PTT',
    name: {
      ko: '후방 좌석 송신(PTT) 스위치',
      zh: '后排座椅无线电发话 (PTT) 开关',
      en: 'FlightCom - Rear Seat PTT',
    },
    description: {
      ko: '교관이나 참관 학생이 후방 좌석에서도 무선 교신 송신을 수행할 수 있는 PTT 구성.',
      zh: '允许坐在后排的教员或观摩学员直接操作无线电对外发话，适合多成员观摩教学。',
      en: 'Rear-seat push-to-talk capability allowing observers or instructors in back seats to transmit.',
    },
    tag: {ko: '교육통신', zh: '教学通话', en: 'Training'},
  },
  {
    id: 'avi-10',
    group: 'avionics',
    nameEn: 'Wet Compass',
    name: {
      ko: '액체식 자기 나침반(Standby Magnetic Compass)',
      zh: '传统液体磁罗盘',
      en: 'Wet Compass',
    },
    description: {
      ko: '전원 차단 상황에서도 방위를 지시하는 전통적 독립 자기 나침반 옵션.',
      zh: '不依赖任何机载电源的传统液浮磁罗盘，提供基础磁航向参考。',
      en: 'Traditional non-electric fluid-damped magnetic standby compass option.',
    },
    tag: {ko: '예비계기', zh: '备用罗盘', en: 'Standby'},
  },
  {
    id: 'avi-11',
    group: 'avionics',
    nameEn: 'BendixKing KR 87 ADF',
    name: {
      ko: 'BendixKing KR 87 자동방향탐지기(ADF)',
      zh: 'BendixKing KR 87 自动定向仪 (ADF)',
      en: 'BendixKing KR 87 ADF',
    },
    description: {
      ko: 'NDB 무선표지국 기반의 전통 계기접근 및 항법 교육이 필요한 국가·기관용 옵션.',
      zh: '面向仍保留 NDB 无方向性信标进近教学课程的航校与监管地区提供。',
      en: 'Automatic Direction Finder receiver for regions and syllabi retaining NDB navigation training.',
    },
    tag: {ko: '레거시항법', zh: '传统导航', en: 'Legacy Nav'},
  },
  {
    id: 'avi-12',
    group: 'avionics',
    nameEn: 'BendixKing KN 63 DME',
    name: {
      ko: 'BendixKing KN 63 거리측정장비(DME)',
      zh: 'BendixKing KN 63 测距仪 (DME)',
      en: 'BendixKing KN 63 DME',
    },
    description: {
      ko: 'VOR/DME 또는 ILS/DME 접근 절차에서 지상국까지의 경사 거리를 직접 측정.',
      zh: '在 VOR/DME 或 ILS/DME 进近程序中直接测量飞机至地面导航台的斜距。',
      en: 'Distance Measuring Equipment providing direct slant-range readout for VOR/DME and ILS/DME approaches.',
    },
    tag: {ko: '레거시항법', zh: '测距导航', en: 'Legacy Nav'},
  },
  {
    id: 'avi-13',
    group: 'avionics',
    nameEn: 'Safe Flight Angle of Attack (AOA) System',
    name: {
      ko: 'Safe Flight 받음각(AOA) 지시 계통',
      zh: 'Safe Flight 迎角 (AOA) 指示系统',
      en: 'Safe Flight Angle of Attack (AOA) System',
    },
    description: {
      ko: '기체 중량·뱅크각에 무관하게 실속까지의 공기역학적 여유를 인덱서로 직관 표시.',
      zh: '无论重量或坡度如何变化，均可直观显示距离失速的气动迎角裕度。',
      en: 'Aerodynamic angle-of-attack indexer displaying real-time stall margin regardless of weight or bank angle.',
    },
    tag: {ko: '비행안전', zh: '失速裕度', en: 'Safety'},
  },

  // Additional Options (5)
  {
    id: 'add-1',
    group: 'additional',
    nameEn: 'Kelly Aerospace Air Conditioning (After market install)',
    name: {
      ko: 'Kelly Aerospace 에어컨 시스템 (사후 장착)',
      zh: 'Kelly Aerospace 机载空调系统（后装选配）',
      en: 'Kelly Aerospace Air Conditioning (After market install)',
    },
    description: {
      ko: '고온 지역 비행학교의 지상 대기 및 저고도 훈련 쾌적성을 높이는 경량 기내 냉방 장치.',
      zh: '适用于高温地区航校的轻量化冷气空调系统，显著改善地面等待与低空飞行舒适度。',
      en: 'Lightweight aftermarket cabin air-conditioning system ideal for hot-climate flight training ops.',
    },
    tag: {ko: '공조옵션', zh: '客舱空调', en: 'Comfort'},
  },
  {
    id: 'add-2',
    group: 'additional',
    nameEn: 'United Kingdom Lighting Package',
    name: {
      ko: '영국 민간항공국(UK) 규격 등화 패키지',
      zh: '英国民航适航标准照明套件',
      en: 'United Kingdom Lighting Package',
    },
    description: {
      ko: '영국 및 영연방 감항 요건에 맞춘 외부 등화 및 식별 조명 사양.',
      zh: '符合英国及英联邦适航规范的外部防撞与航行灯配置方案。',
      en: 'Exterior lighting package configured to meet United Kingdom certification standards.',
    },
    tag: {ko: '규격옵션', zh: '适航套件', en: 'Regulatory'},
  },
  {
    id: 'add-3',
    group: 'additional',
    nameEn: 'AmSafe Seatbelts Pilot and Co-Pilot Positions',
    name: {
      ko: 'AmSafe 조종석·부조종석 에어백 안전벨트',
      zh: 'AmSafe 主/副驾驶安全气囊安全带',
      en: 'AmSafe Seatbelts Pilot and Co-Pilot Positions',
    },
    description: {
      ko: '충격 감지 시 어깨 벨트에서 에어백이 전개되어 전방 승무원의 두부·흉부 부상을 경감.',
      zh: '发生剧烈撞击时肩带气囊自动充气展开，有效降低前排飞行员头部与胸部受伤风险。',
      en: 'Inflatable airbag restraint system integrated into pilot and co-pilot shoulder harnesses.',
    },
    tag: {ko: '충돌안전', zh: '被动安全', en: 'Safety'},
  },
  {
    id: 'add-4',
    group: 'additional',
    nameEn: 'Cargo Net',
    name: {
      ko: '수하물실 고정용 카고 네트',
      zh: '行李舱固定网兜 (Cargo Net)',
      en: 'Cargo Net',
    },
    description: {
      ko: '후방 수하물 공간의 탑재물이 난기류나 기동 중 이동하지 않도록 고정하는 안전망.',
      zh: '用于在颠簸气流或机动飞行期间稳固后方行李物品的专用系留网。',
      en: 'Restraint netting securing baggage and training gear inside the aft cargo compartment.',
    },
    tag: {ko: '적재', zh: '载物系留', en: 'Cargo'},
  },
  {
    id: 'add-5',
    group: 'additional',
    nameEn: 'Halotron Fire Extinguisher',
    name: {
      ko: 'Halotron 기내 소화기',
      zh: 'Halotron 机载洁净气体灭火器',
      en: 'Halotron Fire Extinguisher',
    },
    description: {
      ko: '할론 대체 청정 소화 약제를 사용하여 전자장비 부식이나 잔여물 없이 화재 진압.',
      zh: '采用环保哈龙替代洁净灭火剂，扑救火情时不会腐蚀精密航电设备或残留粉末。',
      en: 'Clean-agent fire extinguisher suppressing cabin fires without leaving corrosive residue on avionics.',
    },
    tag: {ko: '비상장비', zh: '消防应急', en: 'Emergency'},
  },
];

export interface LocalizedVSpeed {
  code: string;
  name: Record<Language, string>;
  value: Record<Language, string>;
  source: 'cockpit' | 'poh';
  note: Record<Language, string>;
}

export const LOCALIZED_V_SPEEDS: LocalizedVSpeed[] = [
  {
    code: 'Vmc',
    name: {
      ko: '단발 최소 조종 속도',
      zh: '单发最小操纵速度',
      en: 'Minimum Control Speed (Air)',
    },
    value: {ko: '56 KIAS', zh: '56 KIAS', en: '56 KIAS'},
    source: 'poh',
    note: {
      ko: '임계 상태 단발 고장 시 방향타로 직진 비행을 유지할 수 있는 최저 지시 대기속도 (적색선)',
      zh: '单发失效且另一台最大功率下，依靠方向舵保持直飞的最低指示空速（红线标记）',
      en: 'Minimum indicated airspeed to maintain directional control with one engine inoperative (red radial)',
    },
  },
  {
    code: 'Vxse',
    name: {
      ko: '단발 최상 승률각 속도',
      zh: '单发最佳爬升角速度',
      en: 'Best Single-Engine Angle of Climb',
    },
    value: {ko: '82 KIAS', zh: '82 KIAS', en: '82 KIAS'},
    source: 'poh',
    note: {
      ko: '단발 작동 상태에서 수평 거리 대비 고도를 가장 가파르게 얻는 속도',
      zh: '单台发动机工作时单位水平距离获得最大高度增益的速度',
      en: 'Airspeed delivering maximum altitude gain per unit horizontal distance on one engine',
    },
  },
  {
    code: 'Vyse',
    name: {
      ko: '단발 최상 승률 속도 (Blue Line)',
      zh: '单发最佳爬升率速度 (蓝线)',
      en: 'Best Single-Engine Rate of Climb (Blue Line)',
    },
    value: {ko: '88 KIAS', zh: '88 KIAS', en: '88 KIAS'},
    source: 'poh',
    note: {
      ko: '단발 비행 시 시간당 최대 상승률을 제공하는 핵심 기준 속도 (청색 방사선)',
      zh: '单发飞行时提供最高垂直爬升率的核心基准速度（蓝色径向线）',
      en: 'Primary target airspeed maximizing altitude gain per unit time with one engine feathered',
    },
  },
  {
    code: 'Vy',
    name: {
      ko: '쌍발 최상 승률 속도',
      zh: '双发最佳爬升率速度',
      en: 'Best Twin-Engine Rate of Climb',
    },
    value: {ko: '88 KIAS', zh: '88 KIAS', en: '88 KIAS'},
    source: 'poh',
    note: {
      ko: '양발 엔진 정상 가동 시 최대 상승률을 얻는 속도',
      zh: '两台发动机正常工作时获得最大爬升率的空速',
      en: 'Airspeed providing maximum climb rate with both engines operating normally',
    },
  },
  {
    code: 'Vlo (Up / Down)',
    name: {
      ko: '랜딩기어 작동 한계 속도',
      zh: '起落架收放限制速度',
      en: 'Max Landing Gear Operating Speed',
    },
    value: {
      ko: '올림 109 / 내림 140 KIAS',
      zh: '收起 109 / 放下 140 KIAS',
      en: '109 KIAS Up / 140 KIAS Down',
    },
    source: 'cockpit',
    note: {
      ko: '계기판 기어 레버 및 상단 플래카드(N8024Q 사진 확인) 기준 작동 제한 속도',
      zh: '经手册座舱照片 (N8024Q) 起落架手柄及顶部标牌直接核实的收放极限速度',
      en: 'Verified directly on the N8024Q cockpit placard and landing gear selector bezel',
    },
  },
  {
    code: 'Vle',
    name: {
      ko: '랜딩기어 확장 상태 최대 속도',
      zh: '起落架放下后最大飞行速度',
      en: 'Max Landing Gear Extended Speed',
    },
    value: {ko: '140 KIAS', zh: '140 KIAS', en: '140 KIAS'},
    source: 'cockpit',
    note: {
      ko: '기어가 내려져 잠긴 상태로 비행 가능한 최대 속도 (상단 플래카드 확인)',
      zh: '起落架处于放下锁定状态时允许飞行的最大指示空速（顶部标牌核实）',
      en: 'Maximum airspeed with landing gear extended and locked (verified on top placard)',
    },
  },
  {
    code: 'Va (3,800 / 2,870 lb)',
    name: {
      ko: '설계 기동 속도',
      zh: '设计机动速度',
      en: 'Design Maneuvering Speed',
    },
    value: {ko: '135 / 115 KIAS', zh: '135 / 115 KIAS', en: '135 / 115 KIAS'},
    source: 'cockpit',
    note: {
      ko: '중량에 따라 변동되며, 최대 조종간 변위 시 기체 구조 한계를 넘지 않는 속도',
      zh: '随飞机重量变化，在该速度下执行全舵面偏转不会超出机体结构过载限制',
      en: 'Weight-dependent limit protecting airframe structure during full, abrupt control deflection',
    },
  },
  {
    code: 'Vfe',
    name: {
      ko: '플랩 확장 최대 속도',
      zh: '襟翼放下最大速度',
      en: 'Max Flap Extended Speed',
    },
    value: {ko: '111 KIAS', zh: '111 KIAS', en: '111 KIAS'},
    source: 'poh',
    note: {
      ko: '최대 플랩(40°) 기준 제한 속도 (단계별 적용 모델은 기체별 POH 확인 필요)',
      zh: '全襟翼（40°）构型下的最大限制空速（分段限速请以具体机型 POH 为准）',
      en: 'Maximum speed with full flaps deployed (check serial-specific POH for intermediate settings)',
    },
  },
  {
    code: 'Max Demo X-Wind',
    name: {
      ko: '최대 시연 측풍 성분',
      zh: '最大验证侧风分量',
      en: 'Max Demonstrated Crosswind',
    },
    value: {ko: '17 kts', zh: '17 kts', en: '17 kts'},
    source: 'cockpit',
    note: {
      ko: '형식증명 비행시험에서 입증된 측풍 이착륙 시연 한계치 (상단 플래카드 확인)',
      zh: '型号合格审定试飞中验证的侧风起降分量基准（顶部标牌核实）',
      en: 'Crosswind component demonstrated during FAA certification flight testing (on placard)',
    },
  },
];

export interface LocalizedCockpitHotspot {
  id: string;
  num: string;
  xPercent: number;
  yPercent: number;
  title: string;
  subtitle: Record<Language, string>;
  detail: Record<Language, string>;
  brochureRef: Record<Language, string>;
}

export const LOCALIZED_COCKPIT_HOTSPOTS: LocalizedCockpitHotspot[] = [
  {
    id: 'g5',
    num: '1',
    xPercent: 10.5,
    yPercent: 39,
    title: 'Garmin G5 Standby',
    subtitle: {
      ko: '독립 전자식 예비 비행 계기',
      zh: '独立电子式备用飞行仪表',
      en: 'Independent Electronic Standby Instrument',
    },
    detail: {
      ko: '좌측 패널 최외곽에 장착된 독립형 전자 예비 자세·속도·고도계입니다. 내장 백업 배터리를 갖추어 주 전력 또는 AHRS 이상 시에도 계기비행 지속성을 보장합니다.',
      zh: '安装于主仪表板最左侧的独立电子备用姿态、空速及高度仪表。内置备用电池，可在主电源或主 AHRS 失效时维持仪表飞行能力。',
      en: 'Mounted at the far left of the panel with an internal backup battery and independent sensors to maintain attitude, airspeed, and altitude during primary system loss.',
    },
    brochureRef: {ko: '표준 기본 사양', zh: '标准配置', en: 'Standard Feature'},
  },
  {
    id: 'pfd',
    num: '2',
    xPercent: 28,
    yPercent: 37,
    title: '10.4" GDU™ 1050 PFD',
    subtitle: {
      ko: '주 비행 시현기 (Primary Flight Display)',
      zh: '主飞行显示器 (Primary Flight Display)',
      en: 'Primary Flight Display',
    },
    detail: {
      ko: '자세 지시계(AI), 대기속도/고도 테이프, 수직속도계 및 HSI를 통합 표시합니다. 옵션인 SVT™(합성 시현)와 AOA(받음각) 지시계 연동 시 직관적 상황 인지가 가능합니다.',
      zh: '集成显示姿态指引、空速/高度带、垂直速度及 HSI 航向。选装 SVT™ 合成视景与 AOA 迎角指示后，可大幅提升态势感知效率。',
      en: 'Displays attitude, airspeed and altitude tapes, vertical speed, and HSI. Integrates seamlessly with optional SVT™ Synthetic Vision and AOA alerts.',
    },
    brochureRef: {ko: '표준 기본 사양', zh: '标准配置', en: 'Standard Feature'},
  },
  {
    id: 'audio',
    num: '3',
    xPercent: 44.5,
    yPercent: 37,
    title: 'GMA™ 1360 Digital Audio Panel',
    subtitle: {
      ko: '디지털 오디오 제어 및 인터콤',
      zh: '数字音频控制面板与内话系统',
      en: 'Digital Audio Panel & Intercom',
    },
    detail: {
      ko: 'PFD와 MFD 중앙에 수직 배치되어 COM1/COM2 송수신 전환, 마커 비콘, 교관-학생 인터콤 격리 및 보조 오디오 입력을 손쉽게 제어합니다.',
      zh: '垂直布置于 PFD 与 MFD 之间，方便控制 COM1/COM2 收发切换、指点信标、机组内话隔离及外部音频输入。',
      en: 'Vertically centered between PFD and MFD for instant COM1/COM2 switching, marker beacon audio, and instructor/student intercom isolation.',
    },
    brochureRef: {ko: '표준 기본 사양', zh: '标准配置', en: 'Standard Feature'},
  },
  {
    id: 'mfd',
    num: '4',
    xPercent: 60.5,
    yPercent: 37,
    title: '10.4" GDU 1050 MFD',
    subtitle: {
      ko: '다기능 시현기 (Multi-Function Display)',
      zh: '多功能显示器 (Multi-Function Display)',
      en: 'Multi-Function Display',
    },
    detail: {
      ko: '좌측 세로 칼럼에 좌·우 엔진 RPM, 흡기압(MAP), 연료유량, 배기온(EGT)/실린더온도(CHT)를 표시하고, 우측 지도에 SafeTaxi·FliteCharts·ADS-B 항적을 중첩합니다.',
      zh: '左侧竖栏实时呈现左右发动机转速 (RPM)、进气压力 (MAP)、燃油流量及 EGT/CHT 温度；右侧地图集成 SafeTaxi、FliteCharts 与 ADS-B 交通态势。',
      en: 'Displays dual-engine RPM, manifold pressure, fuel flow, and EGT/CHT along the left EIS strip alongside SafeTaxi, FliteCharts, and ADS-B traffic.',
    },
    brochureRef: {ko: '표준 기본 사양', zh: '标准配置', en: 'Standard Feature'},
  },
  {
    id: 'quadrant',
    num: '5',
    xPercent: 52.5,
    yPercent: 64,
    title: 'Twin Power Quadrant & Landing Gear',
    subtitle: {
      ko: '쌍발 엔진 레버군 & 랜딩기어 셀렉터',
      zh: '双发油门操纵台与起落架选择手柄',
      en: 'Twin Engine Controls & Gear Selector',
    },
    detail: {
      ko: '중앙 콘솔에 좌/우 스로틀(검정), 프로펠러 피치·페더링(파랑), 믹스처(빨강) 레버 6개가 나란히 배열됩니다. 좌측 기어 셀렉터에는 UP 109 / DOWN 140 KIAS 제한 속도가 각인되어 있습니다.',
      zh: '中央操纵台并列布置左右油门（黑）、螺旋桨变距/顺桨（蓝）、混合比（红）共 6 根推拉杆；左侧起落架手柄旁标有 UP 109 / DOWN 140 KIAS 限速。',
      en: 'Center pedestal housing twin throttle (black), prop pitch/feather (blue), and mixture (red) levers, adjacent to the landing gear selector marked UP 109 / DOWN 140 KIAS.',
    },
    brochureRef: {ko: '추진계통 및 플래카드', zh: '动力操纵与标牌', en: 'Powerplant & Placard'},
  },
  {
    id: 'placard',
    num: '6',
    xPercent: 31,
    yPercent: 25.5,
    title: 'Airspeed Limitations & Cockpit Utility',
    subtitle: {
      ko: '기체 등록번호 N8024Q 제한 속도 플래카드 및 하단 스위치류',
      zh: 'N8024Q 空速限制标牌及下部开关面板',
      en: 'N8024Q Limitations Placard & Utility Switches',
    },
    detail: {
      ko: 'PFD 상단 플래카드에서 Va(135/115 KIAS), Vlo(140 DN / 109 UP), Vle(140 MAX), 최대 시연 측풍(17 KTS)을 즉시 확인할 수 있으며, 하단에는 USB 충전 포트, CO 감지기 경보 및 서킷브레이커 패널이 배치됩니다.',
      zh: 'PFD 上方标牌明确标注了 Va (135/115 KIAS)、Vlo (140 DN / 109 UP)、Vle (140 MAX) 及最大验证侧风 (17 KTS)；下方集成 USB 充电口、CO 告警及断路器面板。',
      en: 'Top placard clearly reads Va 135/115, Vlo 140 DN / 109 UP, Vle 140 MAX, and Demo X-Wind 17 KTS, while lower subpanels house USB ports, CO detector, and circuit breakers.',
    },
    brochureRef: {ko: '브로셔 사진 직접 판독', zh: '手册实拍图核实', en: 'Verified from Brochure Photo'},
  },
];
