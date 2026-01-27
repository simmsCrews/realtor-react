export type TableRow = {
  id: number;
  title: string;
  status: string;
  statusTone: string;
  linkedPullRequests: string;
  subIssueProgress: string;
};

export type KanbanCard = {
  id: number;
  title: string;
  status: string;
};

export type KanbanColumn = {
  id: string;
  title: string;
  subtitle: string;
  tone: string;
  cards: KanbanCard[];
};

export const tableRows: TableRow[] = [
  {
    id: 1,
    title: '더미 데이터 구성',
    status: 'Todo',
    statusTone: 'todo',
    linkedPullRequests: '-',
    subIssueProgress: '-',
  },
  {
    id: 2,
    title: '[멀티모듈] 멀티모듈 구성',
    status: 'In Progress',
    statusTone: 'in-progress',
    linkedPullRequests: '-',
    subIssueProgress: '-',
  },
];

export const initialKanbanColumns: KanbanColumn[] = [
  {
    id: 'todo',
    title: 'Todo',
    subtitle: "This item hasn't been started",
    tone: 'todo',
    cards: [
      { id: 1, title: '더미 데이터 구성', status: 'Draft' },
      { id: 3, title: 'API 명세 정리', status: 'Draft' },
      { id: 4, title: 'UI 시안 반영', status: 'Draft' },
    ],
  },
  {
    id: 'in-progress',
    title: 'In Progress',
    subtitle: 'This is actively being worked on',
    tone: 'in-progress',
    cards: [
      { id: 2, title: '[멀티모듈] 멀티모듈 구성', status: 'Draft' },
      { id: 5, title: '로그인 흐름 연결', status: 'Draft' },
      { id: 6, title: '권한 체크 로직 추가', status: 'Draft' },
    ],
  },
  {
    id: 'done',
    title: 'Done',
    subtitle: 'This has been completed',
    tone: 'done',
    cards: [
      { id: 7, title: '프로젝트 생성', status: 'Draft' },
      { id: 8, title: '기본 폴더 구조 세팅', status: 'Draft' },
    ],
  },
];
