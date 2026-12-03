/* eslint-disable react/jsx-key */
import { Unstyled, useOf, type DocsStoryProps } from '@storybook/addon-docs/blocks';
import rosetta from 'rosetta';
import './TranscriptDocs.css';

export interface KeyboardTranscript {
  key: string;
}

export interface ScreenreaderTranscript {
  message: string;
  lang?: string;
  dir?: string;
}

export interface ScreenreaderTranscriptItem {
  title: string;
  note?: string;
  log: (KeyboardTranscript | ScreenreaderTranscript)[];
}

export interface TranscriptDocsStoryParameters {
  /**
   * There are two ways to supply data in the meta parameters: an `acceptanceCriteriaList` or `acceptanceCriteriaData`.
   * `acceptanceCriteriaList` takes precedence.
   *
   * In the story parameters, `acceptanceCriteriaList` is a list of acceptance criteria IDs.
   */
  transcripts?: ScreenreaderTranscriptItem[];
}

export const TranscriptDocs = (props?: DocsStoryProps) => {
  const story = useOf<'story'>(props?.of).story;

  const storyParameters: TranscriptDocsStoryParameters = story?.parameters || {};

  const transcriptItems = storyParameters['transcripts'];

  const i18n = rosetta({
    nl: {
      languages: {
        ar: 'Arabisch',
        en: 'Engels',
        ja: 'Japans',
        nl: 'Nederlands',
      },
    },
  });

  i18n.locale('nl');

  if (transcriptItems) {
    return (
      <>
        <h3>Transcripties</h3>
        {transcriptItems.map((item) => {
          return (
            <section className="ma-transcript-section">
              <h4>{item.title}</h4>
              {item.note ? (
                <p>
                  <span aria-hidden="true">{'ℹ️ '}</span>
                  {item.note}
                </p>
              ) : null}
              <Unstyled>
                <ol className="ma-transcript-list" role="list">
                  {item.log.map((log) => {
                    let content = '';

                    if (log.message) {
                      content = (
                        <>
                          {log.lang ? <p>{i18n.t(`languages.${log.lang}`)}:</p> : null}
                          <blockquote lang={log.lang} dir={log.dir} className="ma-chat-message">
                            <span className="ma-chat-message__arrow ma-chat-message__arrow--inline-start"></span>
                            <bdi>{log.message}</bdi>
                          </blockquote>
                        </>
                      );
                    } else if (log.key) {
                      content = <kbd className="ma-user-input-badge">{log.key}</kbd>;
                    }

                    return <li className="ma-transcript-list__item">{content}</li>;
                  })}
                </ol>
              </Unstyled>
            </section>
          );
        })}
      </>
    );
  }
  return null;
};
