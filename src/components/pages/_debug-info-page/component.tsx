import React from 'react'
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox'
import copy from 'copy-to-clipboard'
import style from './style.module.scss'


export const DebugInfoPage: React.FC = () => {
	const { Sentry } = window
	const CID = Sentry ? Sentry.debugger.clientID : undefined
	const link = `https://sentry.system.infra.click/organizations/allme/issues/?environment=dev&project=96&query=is%3Aunresolved%20user%3A%22id%3A${CID}%22&statsPeriod=14d`

	const copyToClip = (string: string) => {
		copy(string)
		alert('Copied.')
	}

	return (
		<ConstrainedBox boxClass={style.Component}>
			<h1>Debug Info</h1>
			<p>User ID: <span className={style.styledLink} onClick={() => copyToClip(CID)}>{CID}</span> </p>
			<p>To view debugging information, follow the <a href={link} target='_blank' rel="noreferrer">Sentry Link</a>,
				or <span className={style.styledLink} onClick={() => copyToClip(link)}>copy link to the clipboard.</span></p>
		</ConstrainedBox>
	);
};