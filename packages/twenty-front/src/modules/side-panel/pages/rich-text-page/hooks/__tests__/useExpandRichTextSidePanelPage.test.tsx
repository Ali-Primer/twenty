import { renderHook } from '@testing-library/react';
import { Provider as JotaiProvider } from 'jotai';
import { type ReactNode } from 'react';
import { MemoryRouter } from 'react-router-dom';

import { useExpandRichTextSidePanelPage } from '@/side-panel/pages/rich-text-page/hooks/useExpandRichTextSidePanelPage';
import { viewableRichTextComponentState } from '@/side-panel/pages/rich-text-page/states/viewableRichTextComponentState';
import { jotaiStore } from '@/ui/utilities/state/jotai/jotaiStore';

const mockNavigateToRecordPage = jest.fn();

jest.mock(
  '@/side-panel/pages/record-page/hooks/useNavigateToRecordPageFromSidePanel',
  () => ({
    useNavigateToRecordPageFromSidePanel: () => ({
      navigateToRecordPage: mockNavigateToRecordPage,
    }),
  }),
);

const renderExpandRichTextHook = (initialPathname: string) => {
  const wrapper = ({ children }: { children: ReactNode }) => (
    <JotaiProvider store={jotaiStore}>
      <MemoryRouter initialEntries={[initialPathname]}>{children}</MemoryRouter>
    </JotaiProvider>
  );

  return renderHook(() => useExpandRichTextSidePanelPage(), { wrapper });
};

describe('useExpandRichTextSidePanelPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jotaiStore.set(viewableRichTextComponentState.atom, {
      recordId: 'record-123',
      objectNameSingular: 'company',
      fieldName: 'description',
    });
  });

  it('should return null when already viewing the same record page', () => {
    const { result } = renderExpandRichTextHook('/object/company/record-123');

    expect(result.current).toBeNull();
  });

  it('should return an expand target when viewing a different page', () => {
    const { result } = renderExpandRichTextHook('/objects/companies');

    expect(result.current).not.toBeNull();
    expect(result.current?.hasExpandShortcut).toBe(true);

    result.current?.expand();

    expect(mockNavigateToRecordPage).toHaveBeenCalledWith({
      objectNameSingular: 'company',
      recordId: 'record-123',
    });
  });

  it('should return null when recordId or objectNameSingular is empty', () => {
    jotaiStore.set(viewableRichTextComponentState.atom, {
      recordId: '',
      objectNameSingular: 'company',
      fieldName: 'description',
    });

    const { result } = renderExpandRichTextHook('/objects/companies');

    expect(result.current).toBeNull();
  });
});
