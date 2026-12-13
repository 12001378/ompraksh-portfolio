import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import emailjs from '@emailjs/browser';
import App from './App';

afterEach(() => {
  jest.restoreAllMocks();
});

test('renders Omprakashreddy portfolio content and CV link', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', {
      name: /building software from the service layer to the screen/i,
    })
  ).toBeInTheDocument();
  expect(screen.getByText(/With 2\+ years of experience/)).toBeInTheDocument();
  expect(screen.getByText('02+')).toBeInTheDocument();
  expect(screen.getAllByText(/Orange Innovation/).length).toBeGreaterThan(0);
  expect(
    screen.getByRole('tab', { name: /Orange Innovation/ }).querySelector('img')
  ).toBeInTheDocument();
  expect(
    screen.getByRole('link', { name: /download cv/i })
  ).toHaveAttribute('href', '/Omprakashreddy-Saggam-CV.pdf');
  expect(
    screen.getByRole('link', {
      name: /omprakashreddysaggam9541@gmail.com/i,
    })
  ).toHaveAttribute('href', 'mailto:omprakashreddysaggam9541@gmail.com');

  const technologyStrip = screen.getByRole('region', {
    name: 'Technologies',
  });
  const technologyLogo = technologyStrip.querySelector('.technology-item');
  expect(technologyLogo).toHaveAttribute('role', 'img');
  expect(technologyLogo).toHaveAttribute('aria-label', 'Java 8 / 11 / 17 / 21');
  expect(technologyLogo).not.toHaveTextContent('Java');
  expect(technologyLogo?.querySelector('img')).toHaveAttribute(
    'src',
    '/logos/skills/java.svg'
  );
});

test('filters project cards by the selected category', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'Healthcare' }));

  expect(screen.getByText('1 project')).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: 'MediBridge' })
  ).toBeInTheDocument();
  expect(
    screen.queryByRole('heading', { name: 'Projxty' })
  ).not.toBeInTheDocument();
});

test('switches expertise cards and career timeline tabs', () => {
  render(<App />);

  const nextArea = screen.getByRole('button', {
    name: 'Next expertise area',
  });
  fireEvent.click(nextArea);
  expect(
    screen.getByRole('button', { name: 'Show Frontend engineering' })
  ).toHaveAttribute('aria-pressed', 'true');

  const zubHubTab = screen.getByRole('tab', { name: /ZubHub/ });
  fireEvent.click(zubHubTab);
  expect(zubHubTab).toHaveAttribute('aria-selected', 'true');
  expect(screen.getByRole('tabpanel')).toHaveTextContent(/Full-Stack Java Developer \(Contract\)/);

  const projxtyTab = screen.getByRole('tab', { name: /Projxty/ });
  fireEvent.click(projxtyTab);
  expect(screen.getByRole('tabpanel')).toHaveTextContent(
    'Feb 2025 - Feb 2026'
  );
  expect(screen.getByRole('tabpanel')).toHaveTextContent('Remote');
});

test('switches the skill cards by category and displays the matching count', () => {
  render(<App />);

  const backendCategory = screen.getByRole('button', {
    name: /Backend & APIs 12/,
  });
  fireEvent.click(backendCategory);
  const backendSkills = screen.getByRole('list', {
    name: 'Backend & APIs skills',
  });
  expect(backendSkills).toHaveTextContent('Thymeleaf');
  expect(backendSkills).toHaveTextContent('API Gateway');
  expect(backendSkills).toHaveTextContent('JWT Authentication');
  expect(backendSkills).toHaveTextContent('Keycloak');
  expect(
    Array.from(backendSkills.querySelectorAll('img')).some(
      (image) => image.getAttribute('src') === '/logos/skills/thymeleaf.svg'
    )
  ).toBe(true);
  const getBackendCardLogos = (skillName: string) => {
    const card = Array.from(
      backendSkills.querySelectorAll<HTMLElement>('.skill-card')
    ).find((item) => item.textContent?.includes(skillName));
    return Array.from(card?.querySelectorAll('img') || []).map((image) =>
      image.getAttribute('src')
    );
  };
  expect(getBackendCardLogos('API Gateway')).toContain(
    '/logos/skills/spring.svg'
  );
  expect(getBackendCardLogos('JWT Authentication')).toEqual(
    expect.arrayContaining([
      '/logos/skills/jsonwebtokens.svg',
      '/logos/skills/keycloak.svg',
    ])
  );
  expect(getBackendCardLogos('Keycloak')).toContain(
    '/logos/skills/keycloak.svg'
  );
  expect(getBackendCardLogos('Microservices / DDD')).toEqual(
    expect.arrayContaining(['/logos/skills/java.svg', '/logos/skills/spring.svg'])
  );

  const deliveryCategory = screen.getByRole('button', {
    name: /Data & Delivery 13/,
  });
  fireEvent.click(deliveryCategory);
  const deliverySkills = screen.getByRole('list', {
    name: 'Data & Delivery skills',
  });
  expect(deliverySkills).toHaveTextContent('SonarQube');
  expect(deliverySkills).toHaveTextContent('Maven');
  expect(deliverySkills).toHaveTextContent('Prometheus');
  expect(deliverySkills).toHaveTextContent('Grafana');
  expect(deliverySkills).toHaveTextContent('Technical Documentation');
  expect(
    Array.from(deliverySkills.querySelectorAll('img')).some(
      (image) => image.getAttribute('src') === '/logos/skills/maven.svg'
    )
  ).toBe(true);
  expect(
    Array.from(deliverySkills.querySelectorAll('img')).some(
      (image) => image.getAttribute('src') === '/logos/skills/sonarqube.svg'
    )
  ).toBe(true);
  const deliveryImageSources = Array.from(
    deliverySkills.querySelectorAll('img')
  ).map((image) => image.getAttribute('src'));
  expect(deliveryImageSources).toEqual(
    expect.arrayContaining([
      '/logos/skills/prometheus.svg',
      '/logos/skills/grafana.svg',
      '/logos/skills/openapi.svg',
    ])
  );

  const frontendCategory = screen.getByRole('button', { name: /Frontend 10/ });
  fireEvent.click(frontendCategory);

  expect(frontendCategory).toHaveAttribute('aria-pressed', 'true');
  const frontendSkills = screen.getByRole('list', {
    name: 'Frontend skills',
  });
  expect(frontendSkills).toHaveTextContent('Angular');
  expect(frontendSkills).toHaveTextContent('Tailwind CSS');
  expect(frontendSkills).toHaveTextContent('Bootstrap');
  expect(frontendSkills).toHaveTextContent('Sass / SCSS');
  expect(frontendSkills).not.toHaveTextContent('Spring Boot');
  const frontendImageSources = Array.from(
    frontendSkills.querySelectorAll('img')
  ).map((image) => image.getAttribute('src'));
  expect(frontendImageSources).toHaveLength(11);
  expect(frontendImageSources).toEqual(
    expect.arrayContaining([
      '/logos/skills/tailwindcss.svg',
      '/logos/skills/bootstrap.svg',
      '/logos/skills/sass.svg',
    ])
  );
  expect(frontendSkills.querySelector('img')).toHaveAttribute(
    'src',
    '/logos/skills/react.svg'
  );
});

test('shows an official logo for each education institution', () => {
  render(<App />);

  const epitaCard = screen
    .getByText('EPITA School of Computer Science and Engineering')
    .closest('.education-card');
  const lpuCard = screen
    .getByText('Lovely Professional University')
    .closest('.education-card');

  expect(epitaCard?.querySelector('img')).toHaveAttribute(
    'src',
    '/logos/education/epita.jpg'
  );
  expect(lpuCard?.querySelector('img')).toHaveAttribute(
    'src',
    '/logos/education/lpu.png'
  );
});

test('sends an enquiry through EmailJS and confirms success', async () => {
  const send = jest
    .spyOn(emailjs, 'send')
    .mockResolvedValue(new emailjs.EmailJSResponseStatus(200, 'OK'));
  render(<App />);

  fireEvent.change(screen.getByLabelText('Your name'), {
    target: { value: 'Ada Lovelace' },
  });
  fireEvent.change(screen.getByLabelText('Email address'), {
    target: { value: 'ada@example.com' },
  });
  fireEvent.change(screen.getByLabelText('Message'), {
    target: { value: 'I would like to discuss a role.' },
  });

  const contractOption = screen.getByRole('button', {
    name: 'Contract opportunity',
  });
  fireEvent.click(contractOption);
  expect(contractOption).toHaveAttribute('aria-pressed', 'true');

  fireEvent.click(screen.getByRole('button', { name: /Send message/ }));

  expect(await screen.findByRole('status')).toHaveTextContent(
    'Your message was sent successfully'
  );
  expect(send).toHaveBeenCalledWith(
    'service_ac3v5jb',
    'template_csqnhs4',
    expect.objectContaining({
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      reply_to: 'ada@example.com',
      subject: 'Contract opportunity - Portfolio enquiry',
      message: 'I would like to discuss a role.',
      contact_reason: 'Contract opportunity',
    }),
    { publicKey: 'GAIeFnLSGbIg_wvEE' }
  );
});

test('shows an error when the email service rejects a message', async () => {
  jest.spyOn(console, 'error').mockImplementation(() => {});
  jest.spyOn(emailjs, 'send').mockRejectedValue(new Error('Service unavailable'));
  render(<App />);

  fireEvent.change(screen.getByLabelText('Your name'), {
    target: { value: 'Ada Lovelace' },
  });
  fireEvent.change(screen.getByLabelText('Email address'), {
    target: { value: 'ada@example.com' },
  });
  fireEvent.change(screen.getByLabelText('Message'), {
    target: { value: 'I would like to discuss a role.' },
  });
  fireEvent.click(screen.getByRole('button', { name: /Send message/ }));

  expect(await screen.findByRole('alert')).toHaveTextContent(
    'Your message could not be sent'
  );
});
