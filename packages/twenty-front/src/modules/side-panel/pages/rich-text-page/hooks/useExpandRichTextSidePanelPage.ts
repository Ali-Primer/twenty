import { useLingui } from '@lingui/react/macro';
import { isNonEmptyString } from '@sniptt/guards';
import { useLocation } from 'react-router-dom';
import { AppPath } from 'twenty-shared/types';
import { getAppPath } from 'twenty-shared/utils';

import { useNavigateToRecordPageFromSidePanel } from '@/side-panel/pages/record-page/hooks/useNavigateToRecordPageFromSidePanel';
import { viewableRichTextComponentState } from '@/side-panel/pages/rich-text-page/states/viewableRichTextComponentState';
import { type SidePanelExpandTarget } from '@/side-panel/types/SidePanelExpandTarget';
import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';
import { isMatchingPathname } from '~/utils/isMatchingPathname';

export const useExpandRichTextSidePanelPage =
  (): SidePanelExpandTarget | null => {
    const { t } = useLingui();
    const location = useLocation();

    const { recordId, objectNameSingular } = useAtomStateValue(
      viewableRichTextComponentState,
    );

    const { navigateToRecordPage } = useNavigateToRecordPageFromSidePanel();

    if (!isNonEmptyString(recordId) || !isNonEmptyString(objectNameSingular)) {
      return null;
    }

    const recordPath = getAppPath(AppPath.RecordShowPage, {
      objectNameSingular,
      objectRecordId: recordId,
    });

    if (isMatchingPathname(location.pathname, recordPath)) {
      return null;
    }

    return {
      label: t`Expand record`,
      hasExpandShortcut: true,
      expand: () => navigateToRecordPage({ objectNameSingular, recordId }),
    };
  };
