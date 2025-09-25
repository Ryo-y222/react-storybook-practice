import 'reset.css';
import './App.css'
import { CommonButton } from './components/atoms/CommonButton'
import { InputForm } from './components/atoms/InputForm'
import styles from '../src/components/atoms/InputForm/style.module.css'
import { NavigationLink } from './components/atoms/NavigationLink'
import { BrowserRouter } from 'react-router'
import { TextArea } from './components/atoms/TextArea'
import { TextAreaSection } from './components/molecules/TextAreaSection'
import { InputFormSection } from './components/molecules/InputFormSection'
import { Navigation } from './components/molecules/Navigation'
import { BaseLayout } from './components/organisms/BaseLayout/BaseLayout'
import { TodoList } from './components/organisms/TodoList'
import { TabButton } from './components/atoms/TabButton'
import { MyPageTabs } from './components/organisms/MyPageTabs'
import { SignUpTemplate } from './components/templates/SignUpTemplate'
import { LoginTemplate } from './components/templates/LoginTemplate'


function App() {
  

  return (
    <>
       <TextArea placeholder="test"/>
       <TextAreaSection errorMessage='エラー'/>
    <BrowserRouter>
      <div>TEST</div>
      
      <CommonButton type="submit">{"Create Todo"}</CommonButton>
      <InputForm />
       <InputForm placeholder={"Title"} className={styles.redstyle} />
       <NavigationLink title={"Top"} linkPath='/'/>
       <Navigation />
       <BaseLayout title="Todo LIst BaseLayout"><div>子要素</div></BaseLayout>

       <TabButton label="TabButton" isActive={true} onClick={()=>{}} />

       <MyPageTabs/>

       <SignUpTemplate />
       <LoginTemplate />

       <TodoList
  todoList={[
    {
      id: '1',
      title: 'サンプルTodo',
      content: '内容',
      createdAt: '2025-07-13',
      updatedAt: '2025-07-13',
    },
    {
      id: '2',
      title: '別のTodo',
      content: '詳細内容',
      createdAt: '2025-07-13',
      updatedAt: '2025-07-13',
    },
  ]}
  onDeleteTodo={(id, title) => {
    console.log(`削除: id=${id}, title=${title}`);
  }}
/>
    </BrowserRouter>

    <InputFormSection />
    

    </>
  )
}

export default App
