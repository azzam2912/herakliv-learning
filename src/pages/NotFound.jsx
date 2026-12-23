import { useT } from '../lib/i18n.jsx';
import { Button } from '../components/Button.jsx';
import { Page, PageHeader } from '../components/ui.jsx';

export default function NotFound() {
  const { t } = useT();
  return (
    <Page narrow>
      <PageHeader eyebrow="404" title={t('notFound.title')} lead={t('notFound.text')} />
      <Button to="/">{t('notFound.cta')}</Button>
    </Page>
  );
}
