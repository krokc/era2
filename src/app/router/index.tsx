import AgentsLandingPage from '@/pages/AgentsLandingPage'
import AgentsPage from '@/pages/AgentsPage'
import AudioGenerationPage from '@/pages/AudioGenerationPage'
import AudioPage from '@/pages/AudioPage'
import AuthPage from '@/pages/AuthPage'
import DesignPage from '@/pages/DesignPage'
import HistoryPage from '@/pages/HistoryPage'
import ImageGenerationPage from '@/pages/ImageGenerationPage'
import Index from '@/pages/Index'
import NanoBananaPage from '@/pages/NanoBananaPage'
import NotFound from '@/pages/NotFound'
import PricingPage from '@/pages/PricingPage'
import QueuePage from '@/pages/QueuePage'
import StudiosPage from '@/pages/StudiosPage'
import TextGenerationPage from '@/pages/TextGenerationPage'
import TextPage from '@/pages/TextPage'
import ToolkitPage from '@/pages/ToolkitPage'
import ToolPage from '@/pages/ToolPage'
import VideoGenerationPage from '@/pages/VideoGenerationPage'
import VideoPage from '@/pages/VideoPage'
import { useLocation } from '@/shared/routing'

const routes: Record<string, React.ComponentType> = {
	'/': Index,
	'/text': TextPage,
	'/design': DesignPage,
	'/video': VideoPage,
	'/audio': AudioPage,
	'/agents': AgentsPage,
	'/studios': StudiosPage,
	'/toolkit': ToolkitPage,
	'/history': HistoryPage,
	'/pricing': PricingPage,
	'/auth': AuthPage,
	'/tools/text-generation': TextGenerationPage,
	'/tools/image-generation': ImageGenerationPage,
	'/tools/video-generation': VideoGenerationPage,
	'/tools/audio-generation': AudioGenerationPage,
	'/tools/nano-banana': NanoBananaPage,
	'/tools/agents': AgentsLandingPage,
	'/queue': QueuePage,
}

export function AppRoutes() {
	const { pathname } = useLocation()
	const Page =
		routes[pathname] ?? (pathname.startsWith('/tools/') ? ToolPage : NotFound)
	return <Page />
}
