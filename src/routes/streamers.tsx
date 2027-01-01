import { createFileRoute } from "@tanstack/react-router"
import { createServerFn } from "@tanstack/react-start"
import { PrideGradient } from "#/components/typography"
import { Avatar, AvatarFallback, AvatarImage } from "#/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "#/components/ui/card"
import { getTwitchUsersByNames } from "#/lib/twitch"
import TwitchLogo from "@/assets/icons/glitch_flat_purple.svg?react"

const streamers = [
  "0_tripwire_0",
  "baalorlord",
  "blazikus",
  "bunhara",
  "carlsagan42",
  "commentbagel",
  "croven831",
  "disruptr88",
  "dr0gulus",
  "fletch74",
  "japaneseexport",
  "jmac_sts",
  "merl61",
  "midmillenial",
  "multibradx",
  "navegreed",
  "onepunman_",
  "paparatto18",
  "rebelnae",
  "solowingsc2",
  "sorcerertwyx",
  "strongholdcentral",
  "tonytwitch",
  "vmservice",
  "xecnar",
  "zzzhypnos",
]

const getStreamers = createServerFn().handler(async () => {
  const users = await getTwitchUsersByNames(streamers)

  if (!users) {
    throw new Error("No users found.")
  }

  return users.map((user) => {
    return {
      broadcasterType: user.broadcasterType,
      creationDate: user.creationDate,
      description: user.description,
      displayName: user.displayName,
      id: user.id,
      name: user.name,
      offlinePlaceholderUrl: user.offlinePlaceholderUrl,
      profilePictureUrl: user.profilePictureUrl,
      type: user.type,
    }
  })
})

export const Route = createFileRoute("/streamers")({
  component: StreamerCards,
  loader: async () => {
    return await getStreamers()
  },
})

function StreamerCards() {
  const streamers = Route.useLoaderData()
  const sortedCards = streamers.toSorted((a, b) => {
    const nameA = a.name
    const nameB = b.name

    if (nameA < nameB) {
      return -1
    }

    if (nameA > nameB) {
      return 1
    }

    return 0
  })

  return (
    <>
      <div className="page-wrap pt-10 pb-2 text-center">
        <p className="island-kicker mb-2">The lineup</p>
        <h1 className="display-title mb-3 text-4xl font-bold text-(--ink) sm:text-5xl">
          Streamers
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-(--ink-soft)">
          Meet the amazing gamers supporting{" "}
          <PrideGradient>Pride With Friends</PrideGradient>!
        </p>
      </div>
      <div className="page-wrap mt-6 grid grid-cols-1 justify-items-center gap-4 pb-10 sm:grid-cols-2 xl:grid-cols-3">
        {sortedCards.map((streamer) => {
          return (
            <Card
              className="island-shell w-full max-w-md overflow-hidden rounded-2xl p-0 py-0"
              key={streamer.name}
            >
              <div className="pride-gradient-bg h-1 w-full" />
              <CardHeader className="grid grid-flow-col grid-rows-1 pt-6">
                <CardTitle>
                  <div className="flex flex-row pb-2">
                    <Avatar className="mr-4 ring-2 ring-(--line)" size="lg">
                      <AvatarImage src={streamer.profilePictureUrl} />
                      <AvatarFallback>
                        {streamer.name.slice(0, 2).toLocaleLowerCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="text-2xl font-semibold text-(--ink)">
                        {streamer.displayName}
                      </span>
                    </div>
                  </div>
                </CardTitle>
                <a
                  aria-label={`${streamer.displayName} on Twitch`}
                  className="place-self-end self-center transition hover:opacity-75"
                  href={`https://twitch.tv/${streamer.name}`}
                >
                  <TwitchLogo className="px-2" height="30" />
                </a>
              </CardHeader>
              <CardContent className="pb-6 text-(--ink-soft)">
                {streamer.description}
              </CardContent>
            </Card>
          )
        })}
      </div>
    </>
  )
}
