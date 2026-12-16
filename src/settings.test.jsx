import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from './store';
import Settings from './pages/Settings';

describe('Settings - Notifications & Privacy', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders four notification and privacy options and saves updates', () => {
    const onUpdateUser = vi.fn();
    render(
      <Provider store={store}>
        <Settings
          user={{
            name: 'Test User',
            email: 'test@watchover.org',
            notifications: true,
            locationPermission: true,
            discreetNotifications: false,
            sosContactAlerts: true
          }}
          onUpdateUser={onUpdateUser}
          darkMode={false}
          onToggleDarkMode={vi.fn()}
        />
      </Provider>
    );

    fireEvent.click(screen.getByRole('button', { name: /Notifications & Privacy/i }));

    expect(screen.getByText('Safety Alert Notifications')).toBeInTheDocument();
    expect(screen.getByText('Location Privacy Permission')).toBeInTheDocument();
    expect(screen.getByText('Discreet Notification Mode')).toBeInTheDocument();
    expect(screen.getByText('Emergency SOS Contact Alerts')).toBeInTheDocument();

    const checkboxes = screen.getAllByRole('checkbox');
    expect(checkboxes).toHaveLength(4);
    expect(checkboxes[0]).toBeChecked();
    expect(checkboxes[1]).toBeChecked();
    expect(checkboxes[2]).not.toBeChecked();
    expect(checkboxes[3]).toBeChecked();

    fireEvent.click(checkboxes[2]);
    fireEvent.click(checkboxes[3]);
    expect(checkboxes[2]).toBeChecked();
    expect(checkboxes[3]).not.toBeChecked();

    fireEvent.click(screen.getAllByRole('button', { name: /Save All Settings/i })[0]);

    expect(onUpdateUser).toHaveBeenCalledWith(
      expect.objectContaining({
        notifications: true,
        locationPermission: true,
        discreetNotifications: true,
        sosContactAlerts: false
      })
    );
  });
});
