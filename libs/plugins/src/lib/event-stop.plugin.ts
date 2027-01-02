import type { ListenerOptions } from '@angular/core';
import { EVENT_MANAGER_PLUGINS, EventManagerPlugin } from '@angular/platform-browser';

class EventStopPlugin extends EventManagerPlugin {
  override supports(eventName: string): boolean {
    return (
      eventName.endsWith('.stop') ||
      eventName.endsWith('.immediate') ||
      eventName.endsWith('.prevent')
    );
  }

  override addEventListener(
    element: HTMLElement,
    eventName: string,
    handler: (event: Event) => unknown,
    options?: ListenerOptions,
  ) {
    const event = eventName.slice(0, eventName.lastIndexOf('.'));
    const stop = eventName.endsWith('.stop');
    const prevent = eventName.endsWith('.prevent');

    const eventHandler = (e: Event): void => {
      if (stop) e.stopPropagation();
      else if (prevent) e.preventDefault();
      else e.stopImmediatePropagation();
      handler(e);
    };

    return this.manager.addEventListener(element, event, eventHandler, options);
  }
}

export const provideEventStopPlugin = () => ({
  provide: EVENT_MANAGER_PLUGINS,
  useClass: EventStopPlugin,
  multi: true,
});
