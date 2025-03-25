import { PageContainer } from '@/components/global/pageContainer';
import { JSXElement } from 'solid-js';

export default function AppWrapper(props: { children?: JSXElement }) {
  return <PageContainer>{props.children}</PageContainer>;
}
