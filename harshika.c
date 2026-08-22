  }
  .right-column {
    grid-template-columns: 1fr;
  }
  .form-row {
    grid-template-columns: 1fr;
  }
  .btn-text {
    display: none;
  }
  .btn-primary {
    padding: 10px 14px;
  }
  .shortcut-hint {
    display: none;
  }
}
@media (max-width: 480px) {
  .stats-bar {
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }
  .stat-card {
    padding: 12px;
  }
  .stat-icon {
    display: none;
  }
  .do-now-actions {
    flex-wrap: wrap;
  }
  .progress-grid {
    gap: 10px;
  }
  .progress-ring {
    width: 72px;
    height: 72px;
  }
}
