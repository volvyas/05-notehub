export interface BaseNote {
  title: string;
  content: string;
  tag: string;
}

export interface Note extends BaseNote {
  id: string;
  createdAt: string;
  updatedAt: string;
}

export enum NoteTag {
  Todo = "Todo",
  Work = "Work",
  Personal = "Personal",
  Meeting = "Meeting",
  Shopping = "Shopping",
}
