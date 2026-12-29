export interface Event {
    id: string;
    title: string;
    game: string;
    date: string;
    time: string;
    entryFee?: number;
    registrationNote?: string;
    description: string;
}