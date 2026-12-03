
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Diary from './pages/Diary'
import Edit from './pages/Edit'
import Home from './pages/Home'
import New from './pages/New'
import NotFound from './pages/NotFound'
import Header from './components/Header'
import Button from './components/Button'
import { useReducer, useRef } from 'react'
const mockData = [
  {
    id: 1,
    createdDate: new Date().getTime(),
    emotionId: 1,
    content: '1번 일기 내용'
  },
  {
    id: 2,
    createdDate: new Date().getTime(),
    emotionId: 2,
    content: '2번 일기 내용'
  },
]
const reducer = (state, action) => {
  switch (action.type) {
    case "CREATE":
      return [action.data, ...state]
    default: return state
  }
}

function App() {
  const [data, dispatch] = useReducer(reducer, mockData)
  const idRef = useRef(3)


  const onCreate = (createDate, emotionId, content) => {
    dispatch({
      type: 'CREATE',
      data: {
        id: idRef.current++,
        createDate,
        emotionId,
        content
      }
    })
  }
  return (
    <div>
      <Header
        title="header"
        leftChild={<Button text="Left" />}
        rightChild={<Button text="right" />}
      />
      <Button text="다이어리 생성"
        onClick={() => onCreate(new Date(), 1, "hello")} />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/new' element={<New />} />
        <Route path='/edit/:id' element={<Edit />} />
        <Route path='/diary/:id' element={<Diary />} />
        <Route path='*' element={<NotFound />} />

      </Routes>
    </div>
  )
}

export default App
