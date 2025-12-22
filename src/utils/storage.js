const STORAGE_KEY = 'timesheet_entries';

export const getEntries = () => {
    const entries = localStorage.getItem(STORAGE_KEY);
    return entries ? JSON.parse(entries) : [];
};

export const saveEntry = (entry) => {
    const entries = getEntries();
    const newEntry = { ...entry, id: Date.now().toString(), createdAt: new Date().toISOString() };
    const updatedEntries = [newEntry, ...entries];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEntries));
    return newEntry;
};

export const deleteEntry = (id) => {
    const entries = getEntries();
    const updatedEntries = entries.filter(e => e.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEntries));
    return updatedEntries;
};

export const getProjects = () => {
    return [
        { id: '1', name: 'Website Redesign', color: '#3b82f6' },
        { id: '2', name: 'Mobile App', color: '#8b5cf6' },
        { id: '3', name: 'Internal', color: '#64748b' },
    ];
};
