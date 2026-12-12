import handler from "vinext/server/fetch-handler"

export default {
  fetch(request: Request, env: Env, context: ExecutionContext) {
    if (env.READ_ONLY === "true") {
      return Response.json(
        { message: "データ移行中のため、一時的にサービスを停止しています" },
        { status: 503, headers: { "Retry-After": "120" } },
      )
    }
    return handler.fetch(request, env, context)
  },
}
