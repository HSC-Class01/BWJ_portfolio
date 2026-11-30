import '@fontsource-variable/space-grotesk';
import './style.css';
import { profileInfo, reports } from './content.js';
import book from 'lucide/icons/book-open.svg?raw';
import external from 'lucide/icons/arrow-up-right.svg?raw';
import down from 'lucide/icons/arrow-down.svg?raw';
import up from 'lucide/icons/arrow-up.svg?raw';
import award from 'lucide/icons/award.svg?raw';
import user from 'lucide/icons/user-round.svg?raw';
import chart from 'lucide/icons/chart-no-axes-column.svg?raw';

const icon = svg => svg.replace('<svg', '<svg aria-hidden="true" focusable="false"');
const safeText = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
function publicUrl(value) {
  try {
    const url = new URL(value, location.href);
    return value && (url.protocol === 'https:' || url.protocol === 'http:') ? url.href : '';
  } catch { return ''; }
}
const brand = `<span class="brand-icon">${icon(book)}</span><span><strong>강의노트</strong><small translate="no">Teaching Portfolio</small></span>`;
const certificateAsset = '/certificates/Coursera_KOET0BAYFY54';
const certificateDate = '2026-11-22';
const completionDate = new Intl.DateTimeFormat('ko-KR', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(certificateDate));
const activityIndex = [
  { target: 'github', tone: 'python', icon: user, title: '자기소개 및 프로필', text: '자기소개' },
  { target: 'certificate', tone: 'git', icon: award, title: '<span lang="en">Qualifications and Certifications</span>', text: '자격 및 수료증' },
  { target: 'reports', tone: 'data', icon: chart, title: '<span lang="en">AI-Generated Reports</span>', text: 'AI 기업분석 보고서' },
];

document.querySelector('#app').innerHTML = `
  <a href="#main" class="skip">본문 바로가기</a>
  <header class="site-header" id="top">
    <div class="wrap header-inner">
      <a class="brand" href="#top">${brand}</a>
      <nav aria-label="주 메뉴"><a href="#about">소개</a><a href="#activities">연구 및 활동</a></nav>
    </div>
  </header>
  <main id="main">
    <section class="hero" id="about" aria-labelledby="intro-title">
      <div class="wrap hero-inner">
        <div class="intro">
          <p class="kicker"><span></span> 강의활동 포트폴리오</p>
          <h1 id="intro-title">실전! 기업이 원하는<br><em>ai 강의 포트폴리오</em></h1>
          <p class="hero-description">개념을 배우고, 손으로 직접 만들어 보고, 서로의 결과를 나눠요.<br class="desktop-break"> 자기소개, 수료증, AI 기업분석 보고서를 모았어요.</p>
          <a class="primary" href="#activities">연구 및 활동 보기 ${icon(down)}</a>
        </div>
        <figure class="lesson-board"><img src="/lesson-board.svg" alt="개념을 배우고, 직접 만들고, 서로 나누는 과정을 반복하는 수업 지도" width="500" height="340" fetchpriority="high"></figure>
      </div>
    </section>
    <section class="section activities" id="activities" aria-labelledby="activities-title">
      <div class="wrap">
        <div class="section-top">
          <div><div class="section-label" lang="en">${icon(book)} Research and Activities</div><h2 id="activities-title">연구 및 활동</h2><p>자기소개, 자격 및 수료증, 기업분석 보고서를 살펴보세요.</p></div>
        </div>
        <nav class="activity-index" aria-label="연구 및 활동 목차"><ul>${activityIndex.map(item => `<li><a class="activity-entry ${item.tone}" href="#${item.target}"><span class="activity-entry-icon">${icon(item.icon)}</span><span class="activity-entry-copy"><strong>${item.title}</strong><small>${item.text}</small></span>${icon(down)}</a></li>`).join('')}</ul></nav>
        <section class="activity-detail" id="github" aria-labelledby="profile-title" tabindex="-1">
          <h3 id="profile-title">${icon(user)} 자기소개 및 프로필</h3>
          <div class="resume-card">
            <div class="resume-identity">
              <span class="resume-icon">${icon(user)}</span>
              <dl><dt>이름</dt><dd>${safeText(profileInfo.name)}</dd></dl>
            </div>
            <dl class="resume-details">
              <div><dt>학과</dt><dd>${safeText(profileInfo.department)}</dd></div>
              <div><dt>자격증</dt><dd><ul>${profileInfo.qualifications.map(item => `<li>${icon(award)}<span>${safeText(item)}</span></li>`).join('')}</ul></dd></div>
            </dl>
          </div>
        </section>
        <section class="activity-detail" id="certificate" aria-labelledby="certificate-title" tabindex="-1">
          <h3 id="certificate-title">${icon(award)} <span lang="en">Qualifications and Certifications</span></h3>
          <article class="certificate-record">
            <div class="certificate-paper"><img src="${certificateAsset}.jpg" alt="Global MOOC on the Ethics of AI 수료증 미리보기" width="600" height="464" loading="lazy"></div>
            <div class="certificate-copy">
              <p class="section-label" lang="en">Certificate</p>
              <h4 lang="en">Global MOOC on the Ethics of AI</h4>
              <p><span translate="no">UNESCO · LG AI Research / Coursera</span></p>
              <p>수료일 <time datetime="${certificateDate}">${completionDate}</time></p>
              <div class="certificate-links"><a class="primary" href="${certificateAsset}.pdf" target="_blank" rel="noopener">수료증 PDF 보기 ${icon(external)}<span class="sr-only"> (새 탭)</span></a><a class="text-button" href="https://coursera.org/verify/KOET0BAYFY54" target="_blank" rel="noopener noreferrer">Coursera에서 확인 ${icon(external)}<span class="sr-only"> (새 탭)</span></a></div>
            </div>
          </article>
        </section>
        <section class="activity-detail" id="reports" aria-labelledby="reports-title" tabindex="-1">
          <h3 id="reports-title">${icon(chart)} <span lang="en">AI-Generated Reports</span></h3>
          ${reports.length ? `<ul class="reports-list">${reports.map(report => {
            const url = publicUrl(report.url);
            const thumbnail = report.thumbnail ? publicUrl(report.thumbnail) : '';
            const pages = Number.isInteger(report.pages) && report.pages > 0 ? ` · ${new Intl.NumberFormat('ko-KR').format(report.pages)}쪽` : '';
            return `<li><article class="report-record${thumbnail ? ' has-preview' : ''}">${thumbnail ? `<div class="report-paper"><img src="${safeText(thumbnail)}" alt="" width="361" height="510" loading="lazy"></div>` : ''}<div class="report-copy"><p class="report-type">AI 기업분석${pages}</p><h4>${safeText(report.title)}</h4>${report.description ? `<p>${safeText(report.description)}</p>` : ''}${url ? `<a class="primary" href="${safeText(url)}" target="_blank" rel="noopener noreferrer">보고서 PDF 보기 ${icon(external)}<span class="sr-only"> (새 탭)</span></a>` : ''}</div></article></li>`;
          }).join('')}</ul>` : '<div class="report-empty"><strong>AI 기업분석</strong><p>아직 등록된 기업분석 보고서가 없어요.</p></div>'}
        </section>
      </div>
    </section>
  </main>
  <footer><div class="wrap footer-inner"><a class="brand" href="#top">${brand}</a><a class="back" href="#top">맨 위로 ${icon(up)}</a></div></footer>`;
