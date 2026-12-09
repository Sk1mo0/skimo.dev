/** Prefix static resources and plain anchors when deployed to a repository subpath. */
export function publicPath(path: string) {
    return `${process.env.NEXT_PUBLIC_BASE_PATH || ''}${path}`;
}
