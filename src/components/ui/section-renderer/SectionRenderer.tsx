import Styles from "./_SectionRenderer.module.scss"
import React from "react";


type ContentBlock = {
  tag: string;
  type?: string;
  content?: string | ContentBlock[] | QuizBlock | string[];
  items?: string[];
  listStyle?: string
}

type QuizBlock = {
  type: string;
  qn: string;
  qnSnippet?: string;
  options: string[];
  correctAnswer: number;
  explanation: string;

}
function renderBlock(block: ContentBlock, key: number): React.ReactNode {

  if (block.tag) {
    switch (block.tag) {

      case "p":
        return <p key={key} dangerouslySetInnerHTML={{ __html: block.content as string }}></p>
      case "h1":
        return <h1 key={key} dangerouslySetInnerHTML={{ __html: block.content as string }}></h1>
      case "h2":
        return <h2 key={key} dangerouslySetInnerHTML={{ __html: block.content as string }}></h2>
      case "h3":
        return <h3 key={key} dangerouslySetInnerHTML={{ __html: block.content as string }}></h3>
      case "h4":
        return <h4 key={key} dangerouslySetInnerHTML={{ __html: block.content as string }}></h4>
      case "h5":
        return <h4 key={key} dangerouslySetInnerHTML={{ __html: block.content as string }}></h4>
      case "h6":
        return <h4 key={key} dangerouslySetInnerHTML={{ __html: block.content as string }}></h4>
      case "ol":
        return <ol className={`${Styles[block.listStyle ?? ""]}`} key={key}>
          {(block.items ?? []).map((item, i) => <li className="" key={item + i} dangerouslySetInnerHTML={{ __html: item as string }}></li>)}
        </ol>
      case "ul":
        return <ul className={`${Styles[block.listStyle ?? ""]}`} key={key}>
          {(block.items ?? []).map((item, i) => <li className="" key={item + i} dangerouslySetInnerHTML={{ __html: item as string }}></li>)}
        </ul>
      case "quick-tip":
        return <div className={Styles.quickTip} key={key}>
          <span>Quick Tip:</span>
          <p key={key} dangerouslySetInnerHTML={{ __html: block.content as string }}></p>
        </div>
      case "code":
        return (
          <pre key={key} className={Styles.codeBlock}>
            <code>{block.content as string}</code>
          </pre>
        );
      case "rw-example":
        return (
          <div key={key} className={Styles.rwExample}>
            {(block.content as ContentBlock[]).map((sub, i) => renderBlock(sub, i))}
          </div>
        );
      case "tipsandnotes":
        return (
          <ul key={key} className={Styles.tipsAndNotes}>
            {(block.content as string[]).map((tip, i) => (
              <li key={i} dangerouslySetInnerHTML={{ __html: tip }} />
            ))}
          </ul>
        );
      case "quiz":
        return <div key={key}>Quiz in feature</div>;
      default:
        console.warn("Handle the render for unknown tag", JSON.stringify(block.content,null,2))

    }
  }

}

type SectionRendererProps = {
  content: ContentBlock[];
};

const SectionRenderer = ({content}:SectionRendererProps) => {

  return <>
  {content.map((block,i)=> renderBlock(block,i))}
  </>

}

export default SectionRenderer;