import './Main.css'
import { useState } from 'react'
import SectionStepsList from '../SectionStepsList/SectionStepsList'
import SectionActions from '../SectionActions/SectionActions'
import SectionIntro from '../SectionIntro/SectionIntro'
import TabsSection from '../TabsSection/TabsSection'
import ApplicationForm from '../ApplicationForm/ApplicationForm'
import SectionEffect from '../SectionEffect/SectionEffect'

export default function Main(){

  const [tab, setTab] = useState('effects')

    return (
      <>
        <SectionIntro />
        <TabsSection active={tab} onChange={(current) => setTab(current)} />

        {tab === 'home' && <> <SectionStepsList /> <SectionActions /> </>}

        {tab === 'applicationForm' && <ApplicationForm />}

        {tab === 'effects' && <SectionEffect />}
      </>
    )
}