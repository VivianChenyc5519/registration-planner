import { createEventRecurrencePlugin, createEventsServicePlugin } from "@schedule-x/event-recurrence";

export const eventsServicePlugin = createEventsServicePlugin();
export const recurrencePlugin = createEventRecurrencePlugin();

type CalendarEvent = Parameters<typeof eventsServicePlugin.add>[0];
type EventId = Parameters<typeof eventsServicePlugin.remove>[0];

export const addEvent = (event: CalendarEvent) => {
    eventsServicePlugin.add(event);
}

export const removeEvent = (id: EventId) => {
    eventsServicePlugin.remove(id);
}

export const getAll = () => {
    return eventsServicePlugin.getAll();
}