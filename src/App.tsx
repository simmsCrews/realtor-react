import React, { useState } from 'react';
import './App.css';
import {
  initialKanbanColumns,
  tableRows,
  type KanbanColumn,
  type TableRow,
} from './data/mockData';

type ViewKey = 'view1' | 'view2' | 'view4';
type DraggingCard = {
  cardId: number;
  fromColumnId: string;
};

type DragOverCard = {
  columnId: string;
  index: number;
};

const View2Table = ({ rows }: { rows: TableRow[] }) => (
  <section className="table">
    <div className="table-row table-header">
      <div className="cell title">Title</div>
      <div className="cell">Assignees</div>
      <div className="cell">Status</div>
      <div className="cell">Linked pull requests</div>
      <div className="cell">Sub-issues progress</div>
      <div className="cell narrow">+</div>
    </div>

    {rows.map((row) => (
      <div className="table-row" key={row.id}>
        <div className="cell title">
          <span className="row-index">{row.id}</span>
          <span className="dot" />
          <span className="title-text">{row.title}</span>
        </div>
        <div className="cell muted">-</div>
        <div className="cell">
          <span className={`status-pill ${row.statusTone}`}>
            {row.status}
          </span>
        </div>
        <div className="cell muted">{row.linkedPullRequests}</div>
        <div className="cell muted">{row.subIssueProgress}</div>
        <div className="cell narrow">...</div>
      </div>
    ))}

    <div className="table-row add-row">
      <div className="cell title">
        + You can use Control + Space to add an item
      </div>
    </div>
  </section>
);

const View1Kanban = () => {
  const [kanbanColumns, setKanbanColumns] = useState<KanbanColumn[]>(
    initialKanbanColumns
  );
  const [draggingCard, setDraggingCard] = useState<DraggingCard | null>(null);
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null);
  const [dragOverCard, setDragOverCard] = useState<DragOverCard | null>(null);

  const handleDragStart = (columnId: string, cardId: number) => {
    setDraggingCard({ cardId, fromColumnId: columnId });
  };

  const handleDragEnd = () => {
    setDraggingCard(null);
    setDragOverColumn(null);
    setDragOverCard(null);
  };

  const handleDrop = (toColumnId: string, toIndex?: number) => {
    if (!draggingCard) return;

    setKanbanColumns((prev) => {
      const next = prev.map((column) => ({
        ...column,
        cards: [...column.cards],
      }));
      const fromColumn = next.find(
        (column) => column.id === draggingCard.fromColumnId
      );
      const toColumn = next.find((column) => column.id === toColumnId);

      if (!fromColumn || !toColumn) return prev;

      const cardIndex = fromColumn.cards.findIndex(
        (card) => card.id === draggingCard.cardId
      );
      if (cardIndex === -1) return prev;

      const [movedCard] = fromColumn.cards.splice(cardIndex, 1);
      let insertIndex =
        typeof toIndex === 'number' ? toIndex : toColumn.cards.length;

      if (fromColumn.id === toColumn.id && cardIndex < insertIndex) {
        insertIndex -= 1;
      }

      if (insertIndex < 0) insertIndex = 0;
      if (insertIndex > toColumn.cards.length) {
        insertIndex = toColumn.cards.length;
      }

      toColumn.cards.splice(insertIndex, 0, movedCard);
      return next;
    });

    setDragOverColumn(null);
    setDragOverCard(null);
  };

  return (
    <section className="kanban">
      {kanbanColumns.map((column) => (
        <div
          className={`kanban-column ${
            dragOverColumn === column.id ? 'drag-over' : ''
          }`}
          key={column.id}
          onDragOver={(event) => {
            event.preventDefault();
            setDragOverColumn(column.id);
          }}
          onDragLeave={() => setDragOverColumn(null)}
          onDrop={() => handleDrop(column.id)}
        >
          <div className="kanban-header">
            <div className="kanban-title">
              <span className={`kanban-dot ${column.tone}`} />
              <span>{column.title}</span>
              <span className="kanban-count">{column.cards.length}</span>
            </div>
            <button className="kanban-menu">...</button>
          </div>
          <div className="kanban-subtitle">{column.subtitle}</div>
          <div className="kanban-cards">
            {column.cards.length === 0 ? (
              <div className="kanban-empty">No items</div>
            ) : (
              column.cards.map((card, index) => (
                <div
                  className="kanban-card"
                  key={card.id}
                  draggable
                  onDragStart={() => handleDragStart(column.id, card.id)}
                  onDragEnd={handleDragEnd}
                  onDragOver={(event) => {
                    event.preventDefault();
                    setDragOverColumn(column.id);
                    setDragOverCard({ columnId: column.id, index });
                  }}
                  onDrop={() => handleDrop(column.id, index)}
                >
                  <div
                    className={`drop-indicator ${
                      dragOverCard &&
                      dragOverCard.columnId === column.id &&
                      dragOverCard.index === index
                        ? 'active'
                        : ''
                    }`}
                  />
                  <div className="card-status">
                    <span className="dot" />
                    {card.status}
                  </div>
                  <div className="card-title">{card.title}</div>
                </div>
              ))
            )}
          </div>
          <button className="kanban-add-item">+ Add item</button>
        </div>
      ))}
      <button className="kanban-add-column">+</button>
    </section>
  );
};

function App() {
  const [activeView, setActiveView] = useState<ViewKey>('view1');

  return (
    <div className="page">
      <header className="page-header">
        <div className="breadcrumb">
          futuremaker-projects / Projects / redis-project
          <span className="privacy-pill">Private</span>
        </div>
        <div className="header-actions">
          <button className="btn">Add status update</button>
          <div className="header-actions-group">
            <button className="btn ghost">Insights</button>
            <button className="btn ghost">
              Workflows <span className="badge-count">3</span>
            </button>
          </div>
        </div>
      </header>

      <section className="title-section">
        <div className="title-row">
          <h1>redis-project</h1>
          <span className="lock-pill">Private</span>
        </div>
        <div className="tabs">
          <button
            className={`tab ${activeView === 'view1' ? 'active' : ''}`}
            onClick={() => setActiveView('view1')}
          >
            View 1
          </button>
          <button
            className={`tab ${activeView === 'view2' ? 'active' : ''}`}
            onClick={() => setActiveView('view2')}
          >
            View 2
          </button>
          <button
            className={`tab ${activeView === 'view4' ? 'active' : ''}`}
            onClick={() => setActiveView('view4')}
          >
            View 4
          </button>
          <button className="tab add-tab">+ New view</button>
        </div>
      </section>

      <section className="toolbar">
        <div className="search">
          <span className="search-icon">⌕</span>
          <input placeholder="Filter by keyword or by field" />
        </div>
        <button className="btn ghost">View</button>
      </section>

      {activeView === 'view2' && <View2Table rows={tableRows} />}

      {activeView === 'view1' && <View1Kanban />}

      {activeView === 'view4' && (
        <section className="empty-view">
          <div className="empty-title">View 4</div>
          <div className="empty-subtitle">준비 중인 뷰입니다.</div>
        </section>
      )}
    </div>
  );
}

export default App;
