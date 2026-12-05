"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";

type Props = { onError: () => void; children: ReactNode };

/** Se a cena 3D falhar ao montar/renderizar, avisa o hero para voltar ao modo estático. */
export default class SceneErrorBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    this.props.onError();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
