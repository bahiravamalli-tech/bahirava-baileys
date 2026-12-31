export type QuickReplyButton = { type: 'quick_reply'; text: string; id: string };
export type UrlButton = { type: 'cta_url'; text: string; url: string };
export type CallButton = { type: 'cta_call'; text: string; phoneNumber: string };
export type CopyButton = { type: 'cta_copy'; text: string; code: string };
export type ListRow = { title: string; description?: string; id?: string };
export type ListSection = { title?: string; rows: ListRow[] };
export type ListButton = {
    type: 'single_select';
    title: string;
    sections: { title: string; rows: { title: string; description: string; id: string }[] }[];
};
export type UiButton = QuickReplyButton | UrlButton | CallButton | CopyButton | ListButton;
export type UiMessageOptions = {
    headerTitle?: string;
    image?: unknown;
    video?: unknown;
    document?: unknown;
    location?: unknown;
    body: string;
    footer?: string;
    buttons: UiButton[];
};
export declare const quickReply: (text: string, id?: string) => QuickReplyButton;
export declare const urlButton: (text: string, url: string) => UrlButton;
export declare const callButton: (text: string, phoneNumber: string) => CallButton;
export declare const copyButton: (text: string, code: string) => CopyButton;
export declare const listButton: (title: string, sections: ListSection[]) => ListButton;
export declare const uiMessage: (options: UiMessageOptions) => { interactive: Record<string, unknown> };
export declare const menuMessage: (options: {
    title?: string;
    body: string;
    footer?: string;
    buttonTitle: string;
    sections: ListSection[];
}) => { interactive: Record<string, unknown> };
export declare const selectedButtonId: (message: unknown) => string;
