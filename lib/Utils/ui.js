/**
 * UI helpers: easy builders for interactive (native flow) messages.
 * Every builder returns plain objects accepted by `sendMessage` through
 * the `interactive` content key, e.g.
 * `sock.sendMessage(jid, uiMessage({ body: 'Hi', buttons: [quickReply('Yes', 'yes')] }))`.
 * Grouping rules (enforced by WhatsApp): quick replies only (max 10), or
 * call-to-action buttons only (max 3). A single-select list stands alone.
 */
const requireText = (value, name) => {
    if (typeof value !== 'string' || !value.trim()) {
        throw new Error(`${name} must be a non-empty string`);
    }
    return value;
};
/** Quick-reply button. The tapped id comes back in the response message. */
export const quickReply = (text, id) => ({
    type: 'quick_reply',
    text: requireText(text, 'text'),
    id: requireText(id ?? text, 'id')
});
/** Button that opens a URL. */
export const urlButton = (text, url) => ({
    type: 'cta_url',
    text: requireText(text, 'text'),
    url: requireText(url, 'url')
});
/** Button that starts a phone call. */
export const callButton = (text, phoneNumber) => ({
    type: 'cta_call',
    text: requireText(text, 'text'),
    phoneNumber: requireText(String(phoneNumber ?? ''), 'phoneNumber')
});
/** Button that copies a code to the clipboard. */
export const copyButton = (text, code) => ({
    type: 'cta_copy',
    text: requireText(text, 'text'),
    code: requireText(String(code ?? ''), 'code')
});
/**
 * Single-select list button.
 * sections: [{ title, rows: [{ title, description?, id }] }]
 */
export const listButton = (title, sections) => {
    if (!Array.isArray(sections) || !sections.some(section => section?.rows?.length)) {
        throw new Error('listButton needs at least one section with rows');
    }
    return {
        type: 'single_select',
        title: requireText(title, 'title'),
        sections: sections.map(section => ({
            title: section.title ?? '',
            rows: section.rows.map(row => ({
                title: requireText(row.title, 'row.title'),
                description: row.description ?? '',
                id: requireText(row.id ?? row.title, 'row.id')
            }))
        }))
    };
};
/**
 * Full interactive message content for sendMessage.
 * options: { headerTitle?, image?, video?, document?, location?, body, footer?, buttons }
 */
export const uiMessage = (options = {}) => {
    const { headerTitle, image, video, document, location, body, footer, buttons } = options;
    if (!Array.isArray(buttons) || !buttons.length) {
        throw new Error('uiMessage needs at least one button');
    }
    const header = {};
    if (headerTitle) {
        header.title = headerTitle;
    }
    if (image) {
        header.image = image;
    }
    if (video) {
        header.video = video;
    }
    if (document) {
        header.document = document;
    }
    if (location) {
        header.location = location;
    }
    return {
        interactive: {
            ...(Object.keys(header).length ? { header } : {}),
            body: requireText(body, 'body'),
            ...(footer ? { footer } : {}),
            nativeFlow: { buttons }
        }
    };
};
/** Convenience: menu message with one single-select list button. */
export const menuMessage = ({ title, body, footer, buttonTitle, sections }) => uiMessage({
    headerTitle: title,
    body,
    footer,
    buttons: [listButton(buttonTitle, sections)]
});
/** Extract the tapped button/list id from an incoming message, or ''. */
export const selectedButtonId = (message) => {
    const m = message?.message ?? message;
    if (!m) {
        return '';
    }
    if (m.buttonsResponseMessage?.selectedButtonId) {
        return m.buttonsResponseMessage.selectedButtonId;
    }
    if (m.listResponseMessage?.singleSelectReply?.selectedRowId) {
        return m.listResponseMessage.singleSelectReply.selectedRowId;
    }
    if (m.templateButtonReplyMessage?.selectedId) {
        return m.templateButtonReplyMessage.selectedId;
    }
    const paramsJson = m.interactiveResponseMessage?.nativeFlowResponseMessage?.paramsJson;
    if (paramsJson) {
        try {
            const params = JSON.parse(paramsJson);
            return params.id || params.selected_id || params.row_id || '';
        }
        catch {
            return '';
        }
    }
    return '';
};
