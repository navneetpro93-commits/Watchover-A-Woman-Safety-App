import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import { ToastProvider } from './context/ToastContext';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Footer from './components/Footer';
import Home from './pages/Home';

function renderWithRouter(initialEntry = '/services') {
  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[initialEntry]}>
        <Routes>
          <Route path="/services" element={<Services />} />
          <Route path="/services/:serviceId" element={<ServiceDetail />} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
}

describe('WatchOver Services & Dynamic Routing (8 Modules)', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders all 8 services with dynamic route links /services/1 through /services/8', () => {
    renderWithRouter('/services');

    const links = screen.getAllByRole('link', { name: /Explore Module/i });
    expect(links).toHaveLength(8);

    for (let i = 1; i <= 8; i += 1) {
      expect(links[i - 1]).toHaveAttribute('href', `/services/${i}`);
    }
  });

  it('filters services by category tab and search query', () => {
    renderWithRouter('/services');

    fireEvent.click(screen.getByRole('tab', { name: /Digital & Legal/i }));
    expect(screen.getAllByRole('link', { name: /Explore Module/i })).toHaveLength(2);

    fireEvent.click(screen.getByRole('tab', { name: /All Modules/i }));
    const searchInput = screen.getByLabelText(/Search safety services/i);
    fireEvent.change(searchInput, { target: { value: 'Workplace' } });

    const matched = screen.getAllByRole('link', { name: /Explore Module/i });
    expect(matched).toHaveLength(1);
    expect(matched[0]).toHaveAttribute('href', '/services/5');
  });

  it('dynamically routes and renders all 8 ServiceDetail pages (/services/1..8)', () => {
    const expectedHeadings = [
      'Travel Safety',
      'Public Place Safety',
      'Online Safety',
      'Emergency Preparedness',
      'Workplace & Campus Safety',
      'Home & Residential Security',
      'Self-Defense & Vigilance',
      'Legal Rights & Evidence'
    ];

    expectedHeadings.forEach((title, idx) => {
      const id = idx + 1;
      renderWithRouter(`/services/${id}`);
      expect(screen.getByRole('heading', { level: 1, name: title })).toBeInTheDocument();
      expect(screen.getByText(`/services/${id}`)).toBeInTheDocument();
      cleanup();
    });
  });

  it('updates readiness checklist progress on click and handles unknown serviceId', () => {
    renderWithRouter('/services/8');

    expect(screen.getByText('0/4 Ready')).toBeInTheDocument();
    const firstCheck = screen.getByRole('button', { name: /Timestamps & logs saved/i });
    fireEvent.click(firstCheck);
    expect(screen.getByText('1/4 Ready')).toBeInTheDocument();

    cleanup();
    renderWithRouter('/services/999');
    expect(screen.getByText(/Safety Module Not Found/i)).toBeInTheDocument();
  });

  it('renders only one logo in Footer and omits Safety Categories on Home', () => {
    const { container: footerContainer } = render(
      <Provider store={store}>
        <MemoryRouter>
          <Footer />
        </MemoryRouter>
      </Provider>
    );
    expect(footerContainer.querySelectorAll('.navbar-logo-icon')).toHaveLength(0);
    expect(footerContainer.querySelectorAll('.navbar-logo-img-wrapper')).toHaveLength(1);

    cleanup();

    const { container: homeContainer } = render(
      <Provider store={store}>
        <ToastProvider>
          <MemoryRouter>
            <Home user={{ emergencyContacts: [] }} />
          </MemoryRouter>
        </ToastProvider>
      </Provider>
    );
    expect(screen.queryByText(/Safety Categories/i)).not.toBeInTheDocument();
    expect(homeContainer.querySelector('.categories-grid')).toBeNull();
  });
});
