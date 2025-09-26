import { IEvent } from '../../models/Event';
import Event from '../../models/Event';

export interface CreateEventData {
  title: string;
  description: string;
  date: Date;
  location: string;
}

export class EventService {
  async createEvent(eventData: CreateEventData): Promise<IEvent> {
    try {
      const event = new Event(eventData);
      return await event.save();
    } catch (error) {
      throw new Error(`Failed to create event: ${error}`);
    }
  }

  async getAllEvents(): Promise<IEvent[]> {
    try {
      return await Event.find().sort({ date: 1 });
    } catch (error) {
      throw new Error(`Failed to get events: ${error}`);
    }
  }

  async deleteEvent(id: string): Promise<boolean> {
    try {
      const result = await Event.findByIdAndDelete(id);
      return !!result;
    } catch (error) {
      throw new Error(`Failed to delete event: ${error}`);
    }
  }
}
